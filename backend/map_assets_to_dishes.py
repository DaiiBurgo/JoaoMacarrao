"""
Map local frontend asset images to Dish records and save them to the ImageField.

Usage (PowerShell):
  cd <repo-root>
  .\venv\Scripts\activate; python backend\map_assets_to_dishes.py

The script will look for files in ../frontend/public/assets and attempt to match
each Dish by slug/name. Matched images are saved using the Dish.image ImageField
upload_to path (dishes/...).
"""
import os
import sys
import unicodedata

import django

from django.core.files import File


def normalize_text(s: str) -> str:
    if not s:
        return ""
    s = s.lower()
    s = unicodedata.normalize('NFKD', s)
    s = ''.join(ch for ch in s if ord(ch) < 128)  # remove accents
    # keep only alphanum
    s = ''.join(ch for ch in s if ch.isalnum())
    return s


def main():
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
    django.setup()

    from apps.core.models import Dish

    repo_root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
    assets_dir = os.path.join(repo_root, 'frontend', 'public', 'assets')

    if not os.path.isdir(assets_dir):
        print(f"Assets directory not found: {assets_dir}")
        sys.exit(1)

    # gather candidate files from assets root and optional 'imagens' subfolder
    allowed_ext = {'.png', '.jpg', '.jpeg', '.webp', '.gif'}
    assets = {}

    def add_from_dir(dirpath):
        if not os.path.isdir(dirpath):
            return
        for fname in os.listdir(dirpath):
            name, ext = os.path.splitext(fname)
            if ext.lower() in allowed_ext:
                # prefer files in subfolder only if name not present yet (keep first found)
                if name not in assets:
                    assets[name] = os.path.join(dirpath, fname)

    # scan main assets dir
    add_from_dir(assets_dir)
    # also scan assets/imagens if present
    add_from_dir(os.path.join(assets_dir, 'imagens'))

    if not assets:
        print("No image assets found in assets directory.")

    # prepare normalized filenames
    normalized_assets = {}
    for name, path in assets.items():
        normalized_assets[name] = normalize_text(name)

    print("Found %d candidate images." % len(assets))

    updated = []
    skipped = []

    for dish in Dish.objects.all():
        # skip dishes that already have an image to avoid overwriting unintentionally
        try:
            has_image = bool(dish.image and getattr(dish.image, 'name', None))
        except Exception:
            has_image = False
        if has_image:
            # print(f"Skipping (already has image): {dish.name}")
            continue

        dish_norm = normalize_text(dish.name)
        slug_norm = normalize_text(dish.slug or '')

        best_match = None
        best_score = 0

        for fname, fname_norm in normalized_assets.items():
            # consider variants: original normalized name and name without a leading prefix letter
            fname_variants = [fname_norm]
            if len(fname_norm) > 3:
                # strip a single-letter prefix (common in assets like 'mcarbonara')
                fname_variants.append(fname_norm[1:])

            score = 0
            # compute best score across variants
            variant_best = 0
            for v in fname_variants:
                s = 0
                if slug_norm and slug_norm in v:
                    s += 12
                if dish_norm and dish_norm in v:
                    s += 10

                # match on individual words of the dish name (length >=4)
                words = [w for w in normalize_text(dish.name).split() if len(w) >= 4]
                for w in words:
                    if w and w in v:
                        s += 3

                # small allowance for partial matches (first 5 chars)
                if dish_norm and dish_norm[:5] and dish_norm[:5] in v:
                    s += 1

                if s > variant_best:
                    variant_best = s

            score = variant_best

            if score > best_score:
                best_score = score
                best_match = fname

        if best_score > 0 and best_match:
            asset_path = assets[best_match]
            _, ext = os.path.splitext(asset_path)
            try:
                with open(asset_path, 'rb') as f:
                    django_file = File(f)
                    filename = f"{dish.slug}{ext.lower()}"
                    # save to ImageField (uses upload_to 'dishes/')
                    dish.image.save(filename, django_file, save=True)
                    updated.append((dish.name, os.path.basename(asset_path)))
                    print(f"Updated: {dish.name} <- {os.path.basename(asset_path)}")
            except Exception as e:
                print(f"Error saving image for {dish.name}: {e}")
                skipped.append(dish.name)
        else:
            skipped.append(dish.name)

    print("\nSummary:")
    print(f"Updated {len(updated)} dishes")
    if updated:
        for d, f in updated:
            print(f"  - {d} => {f}")
    print(f"Skipped {len(skipped)} dishes")


if __name__ == '__main__':
    main()

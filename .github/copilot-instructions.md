## Quick guide for AI coding agents working on the João Macarrão repo

This file captures the specific, discoverable knowledge an AI agent needs to be productive here.

1) Big picture (what touches what)
- Monorepo split: `backend/` (Django API) and `frontend/` (React + TypeScript, Vite).
- Backend: Django 5.2 (see `backend/requirements.txt`) with Django REST Framework and SimpleJWT. Key apps live under `backend/apps/` (core, api, payments, accessibility, reviews, contact).
- Frontend: React 18 + TypeScript built with Vite. State in `frontend/src/stores` (Zustand). Services live in `frontend/src/services` and talk to `/api`.
- Media and TTS: media files under `media/` and TTS cache at `media/tts_cache/`. Backend uses Google Cloud Text-to-Speech (`google-cloud-texttospeech` in requirements).

2) Developer workflows & exact commands (local dev)
- Backend (Windows PowerShell):
  - python -m venv venv; venv\Scripts\activate
  - pip install -r requirements.txt
  - copy `.env.example` to `.env` and edit env vars (DB, SECRET_KEY, STORAGE_BACKEND, STRIPE keys)
  - python manage.py makemigrations; python manage.py migrate
  - python manage.py createsuperuser (optional)
  - python manage.py runserver  # serves API at http://localhost:8000

- Frontend (PowerShell):
  - cd frontend; npm install
  - npm run dev  # serves app at http://localhost:3000 (vite)
  - Production build: npm run build; preview with npm run preview

3) Tests & quick checks
- Backend: `python manage.py test` (tests currently minimal/placeholder). Use Django shell `python manage.py shell` for quick DB checks.
- Frontend: `npm test` (Vitest), `npm run test:ui` for the UI runner, `npm run test:coverage` for coverage.

4) Integration points and important files to inspect
- Proxy (dev) — `frontend/vite.config.ts` proxies `/api` and `/media` to `http://localhost:8000`.
- Backend settings and env: `backend/backend/settings/` (base.py, development.py, production.py) and `.env.example`.
- Payment integration: backend logic in `backend/apps/payments/services.py` (Stripe, MercadoPago), frontend payment hooks/services in `frontend/src/services` (look for `payment.service.ts`).
- Text-to-Speech: backend uses `google-cloud-texttospeech` and caches outputs in `media/tts_cache/`.
- Storage backends: local (default), Cloudinary and S3 are supported via `STORAGE_BACKEND` env var — check `backend/README.md` and storage-related settings.

5) Project-specific conventions and patterns
- Backend apps organized by domain under `backend/apps/` — follow existing app boundaries (core/auth, payments, accessibility, reviews, contact).
- Auth: JWT via `djangorestframework-simplejwt`. Tokens endpoints are under `/api/auth/` per README.
- Frontend: prefer TypeScript for all new files; use Zustand stores in `src/stores` for global state; place API wrappers in `src/services` and small presentational components in `src/components`.
- Accessibility-first: many components and hooks implement WCAG patterns (see `frontend/src/hooks` and `frontend/ACCESSIBILITY_*` docs). Respect `prefers-reduced-motion` and ARIA attributes.

6) Helpful examples / recipes
- Health check: GET http://localhost:8000/api/health/ (useful to confirm backend is up).
- To reproduce a full local run:
  - Backend: cd backend; python -m venv venv; venv\Scripts\activate; pip install -r requirements.txt; copy .env.example .env; python manage.py migrate; python manage.py runserver
  - Frontend: cd frontend; npm install; npm run dev

7) Gotchas & notes discovered in repo
- README files disagree slightly about Django version (root README says 4.2; `backend/requirements.txt` pins Django==5.2.0). Trust `backend/requirements.txt` when installing.
- Database: a `db.sqlite3` exists for quick dev but production expects PostgreSQL via `DATABASE_URL` or env vars.
- Media files and TTS cache are stored under `media/` and may grow — storage backend configuration affects CI/deploy.

8) Where to make small/low-risk improvements
- Add or extend backend tests for `backend/apps/*` modules.
- Add frontend unit tests for stores (`frontend/src/stores`) and services (`frontend/src/services`) where coverage is low.

If anything here is unclear or you'd like more detail (for example, API surface for orders/payments or precise location of a payment hook), tell me which area and I'll expand with direct code references and short examples.

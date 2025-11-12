"""
Script para atualizar imagens dos pratos.
João Macarrão - Atualização de Imagens
"""
import os
import django
import requests
import tempfile
from django.core.files import File

# Configurar o ambiente Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from apps.core.models import Dish

# URLs de imagens dos pratos (exemplos do Unsplash)
DISH_IMAGES = {
    'Espaguete ao Frutos do Mar': 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8',
    'Linguine com Camarão e Alho': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8',
    'Fettuccine Alfredo': 'https://images.unsplash.com/photo-1692545458852-03a5e9f186ac',
    'Fettuccine ao Molho de Mariscos': 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85',
    'Penne ao Pesto': 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601',
    'Ravioli de Lagosta': 'https://images.unsplash.com/photo-1587740908075-9e245070dfaa',
    'Bruschetta de Tomate e Manjericão': 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f',
    'Carpaccio de Salmão': 'https://images.unsplash.com/photo-1676037150408-4b59a542fa7c',
    'Camarão ao Alho e Óleo': 'https://images.unsplash.com/photo-1625943555419-56a2cb596640',
    'Salada Caesar com Camarão': 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9',
    'Salada de Rúcula e Tomate': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd',
    'Batata Rústica Assada': 'https://images.unsplash.com/photo-1585109649139-366815a0d713',
    'Arroz de Alho': 'https://images.unsplash.com/photo-1536304447766-da0ed4ce1b73',
    'Tiramisu': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9',
    'Panna Cotta de Frutas Vermelhas': 'https://images.unsplash.com/photo-1488477181946-6428a0291777',
    'Cerveja Artesanal': 'https://images.unsplash.com/photo-1535958636474-b021ee887b13',
    'Refrigerante Lata': 'https://images.unsplash.com/photo-1581636625402-29b2a704ef13',
    'Água com Gás': 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d',
    'Suco de Laranja Natural': 'https://images.unsplash.com/photo-1613478223719-2ab802602423',
    'Suco de Maracujá Natural': 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b',
}

def download_image(url):
    """Download image from URL and return as Django File object"""
    response = requests.get(f"{url}?w=800&q=80")  # Unsplash URL parameters for size and quality
    if response.status_code == 200:
        # Create a temporary file
        img_temp = tempfile.NamedTemporaryFile(delete=True)
        img_temp.write(response.content)
        img_temp.flush()
        return File(img_temp)
    return None

def update_dish_images():
    """Update dish images"""
    print("="*60)
    print("🍝 JOÃO MACARRÃO - ATUALIZAÇÃO DE IMAGENS")
    print("="*60)
    
    for dish in Dish.objects.all():
        if dish.name in DISH_IMAGES:
            print(f"\n📸 Atualizando imagem para '{dish.name}'...")
            try:
                image_url = DISH_IMAGES[dish.name]
                image_file = download_image(image_url)
                
                if image_file:
                    # Define filename using dish slug
                    filename = f"{dish.slug}.jpg"
                    
                    # Save image
                    dish.image.save(filename, image_file, save=True)
                    print(f"✓ Imagem salva como {filename}")
                else:
                    print(f"! Erro ao baixar imagem para '{dish.name}'")
            
            except Exception as e:
                print(f"! Erro ao processar '{dish.name}': {str(e)}")
        else:
            print(f"? Nenhuma imagem definida para '{dish.name}'")
    
    print("\n✅ Processo concluído!")

if __name__ == "__main__":
    update_dish_images()
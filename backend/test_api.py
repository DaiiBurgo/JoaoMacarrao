"""
Script para testar API e imagens dos pratos.
João Macarrão - Teste de API
"""
import os
import django
import json

# Configurar o ambiente Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from apps.core.models import Dish
from apps.api.serializers.menu_serializers import DishListSerializer

# Testar serialização de pratos
dishes = Dish.objects.all()
serializer = DishListSerializer(dishes, many=True)

# Imprimir resultado formatado
print("\n🍝 JOÃO MACARRÃO - TESTE DE API\n")
print("Pratos do cardápio:")
print("="*60)

for dish in serializer.data:
    print(f"\nPrato: {dish['name']}")
    print(f"Imagem: {dish.get('image', 'Nenhuma')}")
    print(f"Categoria: {dish.get('category_name', 'Sem categoria')}")
    print("-"*60)
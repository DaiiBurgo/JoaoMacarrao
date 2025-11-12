import os
import django
import decimal
from django.utils.text import slugify

# Configurar o ambiente Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

# Importar os modelos
from apps.core.models import Category, Dish, Order, OrderItem

def update_menu():
    # Limpar dados existentes
    print("Limpando pedidos existentes...")
    OrderItem.objects.all().delete()
    Order.objects.all().delete()
    
    print("Limpando pratos existentes...")
    Dish.objects.all().delete()
    
    print("Limpando categorias existentes...")
    Category.objects.all().delete()
    
    # Criar categorias
    print("\nCriando categorias...")
    categories = ['Entradas', 'Massas', 'Acompanhamentos', 'Saladas', 'Sobremesas', 'Bebidas']
    for cat_name in categories:
        Category.objects.create(
            name=cat_name,
            slug=slugify(cat_name)
        )
        print(f"✓ Categoria '{cat_name}' criada")
    
    # Criar pratos
    print("\nCriando pratos...")
    pratos = [
        {'name': 'Bruschetta de Tomate e Manjericão', 'category': 'Entradas', 'price': '18.90', 'description': 'Pão italiano tostado com tomate fresco, manjericão e azeite extra virgem'},
        {'name': 'Camarão ao Alho e Óleo', 'category': 'Entradas', 'price': '32.90', 'description': 'Camarões frescos refogados no alho, azeite e pimenta calabresa'},
        {'name': 'Carpaccio de Salmão', 'category': 'Entradas', 'price': '28.90', 'description': 'Fatias finas de salmão fresco com rúcula, parmesão e molho de mostarda'},
        {'name': 'Espaguete ao Frutos do Mar', 'category': 'Massas', 'price': '48.90', 'description': 'Massa fresca com camarões, lulas e mexilhões ao molho de tomate artesanal'},
        {'name': 'Linguine com Camarão e Alho', 'category': 'Massas', 'price': '45.90', 'description': 'Linguine ao dente com camarões grelhados, alho, pimenta e azeite'},
        {'name': 'Fettuccine ao Molho de Mariscos', 'category': 'Massas', 'price': '52.90', 'description': 'Fettuccine cremoso com mix de mariscos frescos e ervas finas'},
        {'name': 'Ravioli de Lagosta', 'category': 'Massas', 'price': '58.90', 'description': 'Ravioli artesanal recheado com lagosta e molho de tomate e manjericão'},
        {'name': 'Fettuccine Alfredo', 'category': 'Massas', 'price': '42.90', 'description': 'Massa artesanal ao molho branco cremoso com queijo parmesão gratinado'},
        {'name': 'Penne ao Pesto', 'category': 'Massas', 'price': '38.90', 'description': 'Massa penne com molho pesto de manjericão fresco, nozes e queijo parmesão'},
        {'name': 'Arroz de Alho', 'category': 'Acompanhamentos', 'price': '12.90', 'description': 'Arroz branco temperado com alho, cebola e ervas finas'},
        {'name': 'Batata Rústica Assada', 'category': 'Acompanhamentos', 'price': '15.90', 'description': 'Batatas cortadas em pedaços grandes, assadas com ervas e azeite'},
        {'name': 'Salada de Rúcula e Tomate', 'category': 'Saladas', 'price': '22.90', 'description': 'Rúcula fresca com tomate cereja, parmesão e molho de limão siciliano'},
        {'name': 'Salada Caesar com Camarão', 'category': 'Saladas', 'price': '28.90', 'description': 'Alface romana, croutons, parmesão e camarões grelhados com molho caesar'},
        {'name': 'Tiramisu', 'category': 'Sobremesas', 'price': '18.90', 'description': 'Sobremesa italiana clássica com café, mascarpone e cacau em pó'},
        {'name': 'Panna Cotta de Frutas Vermelhas', 'category': 'Sobremesas', 'price': '16.90', 'description': 'Creme italiano com calda de frutas vermelhas frescas'},
        {'name': 'Suco de Maracujá Natural', 'category': 'Bebidas', 'price': '8.90', 'description': 'Suco de maracujá fresco, sem conservantes'},
        {'name': 'Refrigerante Lata', 'category': 'Bebidas', 'price': '6.90', 'description': 'Coca-Cola, Fanta ou Sprite'},
        {'name': 'Cerveja Artesanal', 'category': 'Bebidas', 'price': '12.90', 'description': 'Cerveja artesanal local, opções de IPA, Pilsen ou Weiss'},
        {'name': 'Água com Gás', 'category': 'Bebidas', 'price': '4.90', 'description': 'Água mineral com gás, 500ml'},
        {'name': 'Suco de Laranja Natural', 'category': 'Bebidas', 'price': '7.90', 'description': 'Suco de laranja fresco, espremido na hora'}
    ]
    
    for p in pratos:
        cat = Category.objects.get(name=p['category'])
        Dish.objects.create(
            name=p['name'],
            slug=slugify(p['name']),
            description=p['description'],
            price=decimal.Decimal(p['price']),
            category=cat,
            available=True,
            stock=50,
            vegetarian=False  # Pode ser ajustado conforme necessário
        )
        print(f"✓ Prato '{p['name']}' criado")
    
    print("\nAtualização do cardápio concluída com sucesso!")

if __name__ == '__main__':
    update_menu()
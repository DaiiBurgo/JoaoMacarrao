import os
import django
import random
from datetime import datetime, timedelta
from decimal import Decimal

# Configurar o ambiente Django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

# Importar os modelos necessários
from django.contrib.auth import get_user_model
from apps.core.models import Category, Dish, Order, OrderItem
from apps.reviews.models import DishReview

User = get_user_model()

def create_test_users():
    """Criar alguns usuários de teste"""
    print("\n🧑 Criando usuários de teste...")
    
    users = []
    test_users = [
        {
            'username': 'maria2025',
            'email': 'maria2025@example.com',
            'first_name': 'Maria',
            'last_name': 'Silva'
        },
        {
            'username': 'joao2025',
            'email': 'joao2025@example.com',
            'first_name': 'João',
            'last_name': 'Santos'
        },
        {
            'username': 'ana2025',
            'email': 'ana2025@example.com',
            'first_name': 'Ana',
            'last_name': 'Oliveira'
        },
        {
            'username': 'pedro2025',
            'email': 'pedro2025@example.com',
            'first_name': 'Pedro',
            'last_name': 'Costa'
        }
    ]
    
    for user_data in test_users:
        user, created = User.objects.get_or_create(
            username=user_data['username'],
            defaults={
                'email': user_data['email'],
                'first_name': user_data['first_name'],
                'last_name': user_data['last_name']
            }
        )
        if created:
            user.set_password('Test@123')
            user.save()
            print(f"✓ Usuário '{user.username}' criado")
        else:
            print(f"ℹ️ Usuário '{user.username}' já existe")
        users.append(user)
    
    return users

def create_reviews(users):
    """Criar avaliações para os pratos"""
    print("\n⭐ Criando avaliações...")
    
    reviews_data = []
    all_dishes = list(Dish.objects.all())
    
    # Comentários positivos variados
    positive_comments = [
        "Excelente! O sabor é incrível, super recomendo!",
        "Uma das melhores experiências gastronômicas que já tive.",
        "Prato perfeito, apresentação impecável!",
        "Surpreendente! Superou minhas expectativas.",
        "Delicioso! Certamente pedirei novamente.",
        "Qualidade excepcional dos ingredientes.",
        "Porção generosa e sabor marcante.",
        "Combinação perfeita de sabores!",
        "Muito bem preparado e saboroso.",
        "Uma verdadeira experiência italiana!"
    ]
    
    # Garantir que cada usuário avalie um conjunto diferente de pratos
    num_dishes = len(all_dishes)
    dishes_per_user = num_dishes // len(users)
    
    for i, user in enumerate(users):
        # Calcular faixa de pratos para este usuário
        start_idx = i * dishes_per_user
        end_idx = start_idx + dishes_per_user if i < len(users) - 1 else num_dishes
        
        # Selecionar pratos únicos para este usuário
        user_dishes = all_dishes[start_idx:end_idx]
        
        for dish in user_dishes:
            rating = random.choice([4, 4.5, 5])  # Majoritariamente avaliações positivas
            comment = random.choice(positive_comments)
            
            try:
                review = DishReview.objects.create(
                    user=user,
                    dish=dish,
                    rating=rating,
                    comment=comment,
                    is_approved=True
                )
                reviews_data.append(review)
                print(f"✓ Avaliação criada para '{dish.name}' por {user.username}")
            except Exception as e:
                print(f"! Erro ao criar avaliação para '{dish.name}' por {user.username}: {str(e)}")
    
    return reviews_data

def create_orders(users):
    """Criar pedidos de teste"""
    print("\n🛍️ Criando pedidos...")
    
    orders_data = []
    dishes = list(Dish.objects.all())
    
    # Status possíveis para os pedidos
    status_choices = ['pending', 'preparing', 'ready', 'delivered', 'cancelled']
    status_weights = [0.2, 0.3, 0.2, 0.2, 0.1]  # Probabilidades para cada status
    
    # Criar pedidos para os últimos 7 dias
    for _ in range(30):  # 30 pedidos
        user = random.choice(users)
        
        # Data aleatória nos últimos 7 dias
        order_date = datetime.now() - timedelta(
            days=random.randint(0, 7),
            hours=random.randint(0, 24),
            minutes=random.randint(0, 60)
        )
        
        # Status baseado nas probabilidades
        status = random.choices(status_choices, status_weights)[0]
        
        # Criar o pedido
        order = Order.objects.create(
            user=user,
            status=status,
            created_at=order_date
        )
        
        # Adicionar 1 a 4 itens ao pedido
        num_items = random.randint(1, 4)
        order_dishes = random.sample(dishes, num_items)
        
        for dish in order_dishes:
            quantity = random.randint(1, 3)
            OrderItem.objects.create(
                order=order,
                dish=dish,
                quantity=quantity,
                unit_price=dish.price,
                subtotal=dish.price * quantity
            )
        
        # Atualizar total do pedido
        order.calculate_total()
        orders_data.append(order)
        print(f"✓ Pedido #{order.id} criado para {user.username}")
    
    return orders_data

def update_dish_ratings():
    """Atualizar médias das avaliações dos pratos"""
    print("\n📊 Atualizando médias das avaliações...")
    
    for dish in Dish.objects.all():
        dish.update_rating()
        print(f"✓ Avaliações atualizadas para '{dish.name}' - Média: {dish.average_rating:.1f}")

def main():
    """Função principal"""
    print("="*60)
    print("🍝 JOÃO MACARRÃO - POPULAR AVALIAÇÕES E PEDIDOS")
    print("="*60)
    
    try:
        # Limpar dados existentes
        print("\n🧹 Limpando dados existentes...")
        DishReview.objects.all().delete()
        Order.objects.all().delete()
        
        users = create_test_users()
        create_reviews(users)
        create_orders(users)
        update_dish_ratings()
        
        print("\n✅ Dados populados com sucesso!")
        
    except Exception as e:
        print(f"\n❌ ERRO: {str(e)}")
        import traceback
        traceback.print_exc()
        return 1
    
    return 0

if __name__ == '__main__':
    main()
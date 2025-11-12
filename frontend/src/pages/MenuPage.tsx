/**
 * Página do Cardápio
 * João Macarrão - Cardápio Completo
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Filter, ShoppingCart } from 'lucide-react';
import DishCard from '../components/DishCard';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { useCartStore } from '../stores/cartStore';
import type { Dish } from '../types/dish';
import './MenuPage.css';

const MenuPage: React.FC = () => {
  const navigate = useNavigate();
  const { addItem } = useCartStore();
  const { speakText } = useTextToSpeech();
  
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [filteredDishes, setFilteredDishes] = useState<Dish[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  // Categorias disponíveis
  const categories = [
    { id: 'all', name: 'Todos os Pratos' },
    { id: 'Entradas', name: 'Entradas' },
    { id: 'Massas', name: 'Massas' },
    { id: 'Acompanhamentos', name: 'Acompanhamentos' },
    { id: 'Saladas', name: 'Saladas' },
    { id: 'Sobremesas', name: 'Sobremesas' },
    { id: 'Bebidas', name: 'Bebidas' }
  ];

  // Mock data - substituir por chamada à API
  useEffect(() => {
  const mockDishes: Dish[] = [
      // ====================================
      // ENTRADAS (3)
      // ====================================
      {
        id: 1,
        name: 'Bruschetta de Tomate e Manjericão',
        description: 'Pão italiano tostado com tomate fresco, manjericão e azeite extra virgem',
        price: 18.90,
  category: 1,
  category_name: 'Entradas',
        rating: 4.5,
        prepTime: '10 min',
        image: '/assets/images/entradinhadojoao.png',
        available: true,
        stock: 10
      },
      {
        id: 2,
        name: 'Camarão ao Alho e Óleo',
        description: 'Camarões frescos refogados no alho, azeite e pimenta calabresa',
        price: 32.90,
  category: 1,
  category_name: 'Entradas',
        rating: 4.8,
        prepTime: '15 min',
        image: '/assets/images/camaraoaoalho.jpg',
        available: true,
        stock: 10
      },
      {
        id: 3,
        name: 'Carpaccio de Salmão',
        description: 'Fatias finas de salmão fresco com rúcula, parmesão e molho de mostarda',
        price: 28.90,
  category: 1,
  category_name: 'Entradas',
        rating: 4.7,
        prepTime: '8 min',
        image: '/assets/images/burrata.png',
        available: true,
        stock: 10
      },

      // ====================================
      // MASSAS (6 - sendo 4 com frutos do mar)
      // ====================================
      {
        id: 4,
        name: 'Espaguete ao Frutos do Mar',
        description: 'Massa fresca com camarões, lulas e mexilhões ao molho de tomate artesanal',
        price: 48.90,
  category: 2,
  category_name: 'Massas',
        rating: 5,
        prepTime: '25 min',
        image: '/assets/images/mcarbonara.png',
        available: true,
        stock: 10
      },
      {
        id: 5,
        name: 'Linguine com Camarão e Alho',
        description: 'Linguine ao dente com camarões grelhados, alho, pimenta e azeite',
        price: 45.90,
  category: 2,
  category_name: 'Massas',
        rating: 4.6,
        prepTime: '20 min',
        image: '/assets/images/mcarretiera.png',
        available: true,
        stock: 10
      },
      {
        id: 6,
        name: 'Fettuccine ao Molho de Mariscos',
        description: 'Fettuccine cremoso com mix de mariscos frescos e ervas finas',
        price: 52.90,
  category: 2,
  category_name: 'Massas',
        rating: 4.9,
        prepTime: '30 min',
        image: '/assets/images/mmolho.png',
        available: true,
        stock: 10
      },
      {
        id: 7,
        name: 'Ravioli de Lagosta',
        description: 'Ravioli artesanal recheado com lagosta e molho de tomate e manjericão',
        price: 58.90,
  category: 2,
  category_name: 'Massas',
        rating: 5,
        prepTime: '35 min',
        image: '/assets/images/Ravioli de Lagosta.jpg',
        available: true,
        stock: 10
      },
      {
        id: 8,
        name: 'Fettuccine Alfredo',
        description: 'Massa artesanal ao molho branco cremoso com queijo parmesão gratinado',
        price: 42.90,
  category: 2,
  category_name: 'Massas',
        rating: 4.5,
        prepTime: '20 min',
        image: '/assets/images/mmolhobranco.png',
        available: true,
        stock: 10
      },
      {
        id: 9,
        name: 'Penne ao Pesto',
        description: 'Massa penne com molho pesto de manjericão fresco, nozes e queijo parmesão',
        price: 38.90,
  category: 2,
  category_name: 'Massas',
        rating: 4.3,
        prepTime: '15 min',
        image: '/assets/images/mpesto.png',
        available: true,
        stock: 10
      },

      // ====================================
      // ACOMPANHAMENTOS (2)
      // ====================================
      {
        id: 10,
        name: 'Arroz de Alho',
        description: 'Arroz branco temperado com alho, cebola e ervas finas',
        price: 12.90,
  category: 3,
  category_name: 'Acompanhamentos',
        rating: 4.2,
        prepTime: '15 min',
        image: '/assets/images/polentafrita.png',
        available: true,
        stock: 10
      },
      {
        id: 11,
        name: 'Batata Rústica Assada',
        description: 'Batatas cortadas em pedaços grandes, assadas com ervas e azeite',
        price: 15.90,
  category: 3,
  category_name: 'Acompanhamentos',
        rating: 4.4,
        prepTime: '25 min',
        image: '/assets/images/batatasfritas.png',
        available: true,
        stock: 10
      },

      // ====================================
      // SALADAS (2)
      // ====================================
      {
        id: 12,
        name: 'Salada de Rúcula e Tomate',
        description: 'Rúcula fresca com tomate cereja, parmesão e molho de limão siciliano',
        price: 22.90,
  category: 4,
  category_name: 'Saladas',
        rating: 4.3,
        prepTime: '8 min',
        image: '/assets/images/salada-rucula.jpg',
        available: true,
        stock: 10
      },
      {
        id: 13,
        name: 'Salada Caesar com Camarão',
        description: 'Alface romana, croutons, parmesão e camarões grelhados com molho caesar',
        price: 28.90,
  category: 4,
  category_name: 'Saladas',
        rating: 4.6,
        prepTime: '12 min',
        image: '/assets/images/salada-caesar-camarao.jpg',
        available: true,
        stock: 10
      },

      // ====================================
      // SOBREMESAS (2)
      // ====================================
      {
        id: 14,
        name: 'Tiramisu',
        description: 'Sobremesa italiana clássica com café, mascarpone e cacau em pó',
        price: 18.90,
  category: 5,
  category_name: 'Sobremesas',
        rating: 4.9,
        prepTime: '10 min',
        image: '/assets/images/tiramisu.jpg',
        available: true,
        stock: 10
      },
      {
        id: 15,
        name: 'Panna Cotta de Frutas Vermelhas',
        description: 'Creme italiano com calda de frutas vermelhas frescas',
        price: 16.90,
  category: 5,
  category_name: 'Sobremesas',
        rating: 4.5,
        prepTime: '5 min',
        image: '/assets/images/panna-cotta.jpg',
        available: true,
        stock: 10
      },

      // ====================================
      // BEBIDAS (5)
      // ====================================
      {
        id: 16,
        name: 'Suco de Maracujá Natural',
        description: 'Suco de maracujá fresco, sem conservantes',
        price: 8.90,
  category: 6,
  category_name: 'Bebidas',
        rating: 4.2,
        prepTime: '2 min',
        image: '/assets/images/suco-maracuja.jpg',
        available: true,
        stock: 10
      },
      {
        id: 17,
        name: 'Refrigerante Lata',
        description: 'Coca-Cola, Fanta ou Sprite',
        price: 6.90,
  category: 6,
  category_name: 'Bebidas',
        rating: 4.0,
        prepTime: '1 min',
        image: '/assets/images/cocacola.png',
        available: true,
        stock: 10
      },
      {
        id: 18,
        name: 'Cerveja Artesanal',
        description: 'Cerveja artesanal local, opções de IPA, Pilsen ou Weiss',
        price: 12.90,
  category: 6,
  category_name: 'Bebidas',
        rating: 4.3,
        prepTime: '1 min',
        image: '/assets/images/heineken.png',
        available: true,
        stock: 10
      },
      {
        id: 19,
        name: 'Água com Gás',
        description: 'Água mineral com gás, 500ml',
        price: 4.90,
  category: 6,
  category_name: 'Bebidas',
        rating: 4.1,
        prepTime: '1 min',
        image: '/assets/images/agua-gas.jpg',
        available: true,
        stock: 10
      },
      {
        id: 20,
        name: 'Suco de Laranja Natural',
        description: 'Suco de laranja fresco, espremido na hora',
        price: 7.90,
  category: 6,
  category_name: 'Bebidas',
        rating: 4.4,
        prepTime: '3 min',
        image: '/assets/images/sucodelaranja.png',
        available: true,
        stock: 10
      }
    ];

    setTimeout(() => {
      setDishes(mockDishes);
      setFilteredDishes(mockDishes);
      setLoading(false);
    }, 500);
  }, []);

  // Filtrar e ordenar pratos
  useEffect(() => {
    let filtered = dishes;

    // Filtrar por categoria
    if (selectedCategory !== 'all') {
  filtered = filtered.filter(dish => dish.category === Number(selectedCategory));
    }

    // Filtrar por termo de busca
    if (searchTerm) {
      filtered = filtered.filter(dish =>
        dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        dish.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Ordenar
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return (b.rating || 0) - (a.rating || 0);
        default:
          return 0;
      }
    });

    setFilteredDishes(filtered);
  }, [dishes, selectedCategory, searchTerm, sortBy]);

  const handleAddToCart = async (dish: Dish) => {
    addItem(dish, 1);
    speakText(`${dish.name} adicionado ao carrinho!`);
  };

  const handlePlayAudio = (text: string) => {
    speakText(text);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(e.target.value);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSortBy(e.target.value);
  };

  return (
    <div className="menu-page">
      <div className="menu-container">
        {/* Header */}
        <header className="menu-header">
          <button
            onClick={() => navigate('/')}
            className="btn-back"
            aria-label="Voltar para página inicial"
          >
            <ArrowLeft size={20} />
            Voltar
          </button>
          <h1 className="menu-title">
            <ShoppingCart size={32} />
            Nosso Cardápio
          </h1>
          <p className="menu-subtitle">
            Delícias artesanais preparadas com ingredientes frescos e muito amor
          </p>
        </header>

        {/* Filtros e Busca */}
        <div className="menu-filters">
          <div className="search-container">
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Buscar pratos..."
              value={searchTerm}
              onChange={handleSearch}
              className="search-input"
              aria-label="Buscar pratos"
            />
          </div>

          <div className="filters-row">
            <div className="filter-group">
              <Filter size={18} />
              <select
                value={selectedCategory}
                onChange={handleCategoryChange}
                className="filter-select"
                aria-label="Filtrar por categoria"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <select
                value={sortBy}
                onChange={handleSortChange}
                className="filter-select"
                aria-label="Ordenar pratos"
              >
                <option value="name">Nome A-Z</option>
                <option value="price-low">Menor Preço</option>
                <option value="price-high">Maior Preço</option>
                <option value="rating">Melhor Avaliação</option>
              </select>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="menu-results">
          <div className="results-header">
            <h2 className="results-title">
              {filteredDishes.length} {filteredDishes.length === 1 ? 'prato encontrado' : 'pratos encontrados'}
            </h2>
            {selectedCategory !== 'all' && (
              <span className="category-badge">
                {categories.find(c => c.id === selectedCategory)?.name}
              </span>
            )}
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner" aria-label="Carregando cardápio"></div>
              <p>Carregando delícias...</p>
            </div>
          ) : filteredDishes.length === 0 ? (
            <div className="empty-results">
              <div className="empty-icon">🍝</div>
              <h3>Nenhum prato encontrado</h3>
              <p>Tente ajustar os filtros ou termo de busca</p>
            </div>
          ) : (
            <div className="dishes-grid">
              {filteredDishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish as Dish}
                  onAddToCart={handleAddToCart}
                  onPlayAudio={handlePlayAudio}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MenuPage;

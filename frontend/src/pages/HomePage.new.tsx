import React, { useState, useEffect } from 'react';
import { MapPin, Play, Volume2, ChevronRight } from 'lucide-react';
import DishCard from '../components/DishCard';
import { useTextToSpeech } from '../hooks/useTextToSpeech';
import { useCartStore } from '../stores/cartStore';
import { menuService } from '../services/menu.service';
import type { Dish } from '../types/dish';
import '../styles/home-page.css';

const HomePage: React.FC = () => {
  const [dishes, setDishes] = useState<Dish[]>([]);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [loading, setLoading] = useState(true);
  const { speakText } = useTextToSpeech();
  const { addItem } = useCartStore();

  // Carregar pratos em destaque
  useEffect(() => {
    const loadDishes = async () => {
      try {
        setLoading(true);
        // Buscar pratos disponíveis, ordenados por avaliação
        const apiDishes = await menuService.getAvailableDishes({
          ordering: '-average_rating'
        });
        
        // Mapear dados da API para o formato esperado pelo componente
        const mappedDishes = apiDishes.slice(0, 6).map(dish => ({
          ...dish,
          category: dish.category_name,
          rating: dish.average_rating,
          prepTime: '25-30 min' // Valor padrão para todos os pratos
        }));
        
        setDishes(mappedDishes);
      } catch (error) {
        console.error('Erro ao carregar pratos:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadDishes();
  }, []);

  // Handlers
  const handlePlayVideo = () => {
    setIsVideoPlaying(true);
    // Implementar lógica de vídeo
    setTimeout(() => setIsVideoPlaying(false), 3000);
  };

  const handlePlayAudio = (text: string) => {
    speakText(text);
  };

  const handleAddToCart = async (dish: Dish) => {
    addItem(dish, 1);
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-content">
            <h1>João Macarrão</h1>
            <p className="hero-subtitle">
              Massas artesanais e frutos do mar com o verdadeiro sabor italiano
            </p>

            <div className="hero-cta">
              <a href="/menu" className="btn btn-primary">
                Ver Cardápio
                <ChevronRight size={20} />
              </a>

              <button onClick={handlePlayVideo} className="btn btn-outline">
                <Play size={20} />
                Ver Vídeo
              </button>
            </div>

            <div className="hero-info">
              <div className="info-item">
                <MapPin size={20} />
                <span>Bertioga, SP</span>
              </div>

              <div className="info-item">
                <Volume2 size={20} />
                <button 
                  onClick={() => handlePlayAudio("João Macarrão. Massas artesanais e frutos do mar com o verdadeiro sabor italiano.")}
                  className="btn-audio"
                >
                  Ouvir Descrição
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dishes Section */}
      <section className="featured-dishes-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Pratos em Destaque</h2>
            <p className="section-subtitle">
              Conheça nossos pratos mais amados, feitos com ingredientes frescos e muito carinho
            </p>
          </div>

          {loading ? (
            <div className="loading-container">
              <div className="spinner" aria-label="Carregando pratos"></div>
              <p>Carregando delícias...</p>
            </div>
          ) : (
            <div className="dishes-grid">
              {dishes.map((dish) => (
                <DishCard
                  key={dish.id}
                  dish={dish}
                  onAddToCart={handleAddToCart}
                  onPlayAudio={handlePlayAudio}
                />
              ))}
            </div>
          )}

          <div className="section-cta">
            <a href="/menu" className="btn btn-secondary btn-lg">
              Ver Cardápio Completo
              <ChevronRight size={20} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
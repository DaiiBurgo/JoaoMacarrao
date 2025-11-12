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
        // Buscar apenas pratos disponíveis, ordenados por avaliação
        const data = await menuService.getAvailableDishes({
          ordering: '-average_rating'
        });
        // Pegar os 6 primeiros pratos mais bem avaliados
        setDishes(data.slice(0, 6));
      } catch (error) {
        console.error('Erro ao carregar pratos:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadDishes();
  }, []);

  const handleAddToCart = async (dish: Dish) => {
    if (dish) {
      addItem(dish, 1);
      alert('Prato adicionado ao carrinho!');
    }
  };  const handlePlayAudio = (text: string) => {
    speakText(text);
  };


  return (
    <div className="home-page">
      {/* Hero Banner with Videos */}
      <section className="hero-section" aria-label="Banner principal com vídeos">
        <div className="hero-videos">
          <video src="/assets/images/polpetone.mp4" autoPlay loop muted playsInline className="hero-video" aria-label="Vídeo de preparo do Polpetone">Seu navegador não suporta a reprodução de vídeos.</video>
          <video src="/assets/camarao.mp4" autoPlay loop muted playsInline className="hero-video" aria-label="Vídeo de preparo do Camarão">Seu navegador não suporta a reprodução de vídeos.</video>
          <video src="/assets/fetuccine.mp4" autoPlay loop muted playsInline className="hero-video" aria-label="Vídeo de preparo do Fetuccine">Seu navegador não suporta a reprodução de vídeos.</video>
        </div>
        <div className="hero-overlay"></div>
  <div className="hero-content" style={{ marginTop: '2.5rem' }}>
          <h1 className="hero-title animate-fade-in">Massas Artesanais e Frutos do Mar</h1>
          <p className="hero-description animate-fade-in">
            Tradição italiana encontra o frescor do mar. Cada prato é uma experiência única, preparada com ingredientes selecionados e muito amor.
          </p>
          <div className="hero-actions animate-fade-in">
            <a href="#menu" className="btn btn-primary btn-lg">
              <span>Ver Cardápio</span>
              <ChevronRight size={20} />
            </a>
            <button className="btn btn-outline btn-lg" onClick={() => speakText('Bem-vindo ao João Macarrão! Massas artesanais e frutos do mar com o sabor autêntico do litoral.')}> <Volume2 size={20} /> <span>Ouvir Apresentação</span> </button>
          </div>
        </div>
        <div className="hero-decoration" aria-hidden="true">
          <div className="decoration-wave"></div>
          <div className="decoration-bubbles">
            <span className="bubble bubble-1">🍝</span>
            <span className="bubble bubble-2">🦐</span>
            <span className="bubble bubble-3">🐚</span>
            <span className="bubble bubble-4">🦑</span>
            <span className="bubble bubble-5">🐟</span>
            <span className="bubble bubble-6">🍤</span>
            <span className="bubble bubble-7">🦞</span>
            <span className="bubble bubble-8">🐙</span>
            <span className="bubble bubble-9">🦀</span>
            <span className="bubble bubble-10">🌊</span>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="menu-section" id="menu" aria-label="Cardápio em destaque">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Pratos em Destaque</h2>
            <p className="section-subtitle">Conheça nossos pratos mais amados, feitos com ingredientes frescos e muito carinho</p>
          </div>
          {loading ? (
            <div className="loading-container">
              <div className="spinner" aria-label="Carregando pratos"></div>
              <p>Carregando delícias...</p>
            </div>
          ) : (
            <div className="dishes-grid">
              {dishes.map((dish) => (
                <DishCard key={dish.id} dish={dish} onAddToCart={handleAddToCart} onPlayAudio={handlePlayAudio} />
              ))}
              {/* Acrescenta 3 pratos da categoria Massas */}
              <DishCard dish={{ id: 101, name: 'Ravioli de Lagosta', description: 'Ravioli artesanal recheado com lagosta e molho de tomate e manjericão', price: 58.90, category: 2, category_name: 'Massas', rating: 5, prepTime: '35 min', image: '/assets/images/Ravioli de Lagosta.jpg', available: true, stock: 10 }} onAddToCart={handleAddToCart} onPlayAudio={handlePlayAudio} />
              <DishCard dish={{ id: 102, name: 'Fettuccine Alfredo', description: 'Massa artesanal ao molho branco cremoso com queijo parmesão gratinado', price: 42.90, category: 2, category_name: 'Massas', rating: 4.5, prepTime: '20 min', image: '/assets/images/mmolhobranco.png', available: true, stock: 10 }} onAddToCart={handleAddToCart} onPlayAudio={handlePlayAudio} />
              <DishCard dish={{ id: 103, name: 'Penne ao Pesto', description: 'Massa penne com molho pesto de manjericão fresco, nozes e queijo parmesão', price: 38.90, category: 2, category_name: 'Massas', rating: 4.3, prepTime: '15 min', image: '/assets/images/mpesto.png', available: true, stock: 10 }} onAddToCart={handleAddToCart} onPlayAudio={handlePlayAudio} />
            </div>
          )}
          <div className="section-cta">
            <a href="/menu" className="btn btn-secondary btn-lg">Ver Cardápio Completo <ChevronRight size={20} /></a>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="location-section" aria-label="Localização e contato">
        <div className="container">
          <div className="location-content">
            <div className="location-info">
              <h2 className="location-title">Visite-nos</h2>
              <p className="location-description">Estamos localizados no Centro Comercial Maitinga, em Bertioga. Venha conhecer nosso espaço acolhedor e acessível.</p>
              <div className="location-details">
                <div className="detail-item">
                  <MapPin size={24} className="detail-icon" aria-hidden="true" />
                  <div>
                    <strong>Endereço</strong>
                    <address>Av. Anchieta, 2969 - Maitinga<br />Bertioga - SP<br />CEP: 11251-175<br /><small>Centro Comercial Maitinga</small></address>
                  </div>
                </div>
              </div>
              <div className="location-actions">
                <a href="https://www.google.com/maps/place/5V8G%2BQ4+Maitinga,+Bertioga+-+SP/@-23.8329375,-46.1246875,17z" target="_blank" rel="noopener noreferrer" className="btn btn-coral btn-lg"><MapPin size={20} /><span>Ver no Mapa</span></a>
                <a href="https://wa.me/5513981669000?text=Olá!%20Gostaria%20de%20fazer%20uma%20reserva" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg"><span>Fazer Reserva</span></a>
              </div>
            </div>
            <div className="location-map">
              <div className="map-placeholder">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3645.872842767235!2d-46.1246875!3d-23.8329375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDU5JzU4LjYiUyA0NsKwMDcnMjkuMCJX!5e0!3m2!1spt-BR!2sbr!4v1234567890" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Localização do restaurante João Macarrão em Bertioga"></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section" aria-label="Chamada para ação">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">Pronto para Saborear?</h2>
            <p className="cta-description">Faça seu pedido agora pelo WhatsApp e receba em casa ou retire no restaurante</p>
            <a href="https://wa.me/5513981669000?text=Olá!%20Gostaria%20de%20fazer%20um%20pedido" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp btn-lg cta-button"><span>Peça pelo WhatsApp</span><ChevronRight size={20} /></a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;

/**
 * Página Sobre - João Macarrão
 * História e valores do restaurante
 */
import React from 'react';
import { Heart, Award, Users, Leaf } from 'lucide-react';

const AboutPage: React.FC = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="about-hero-content">
          <h1>Nossa História</h1>
          <p className="hero-subtitle">
            Tradição italiana encontra o frescor do litoral
          </p>
        </div>
        
        {/* Decorative Elements */}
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

      {/* Main Content */}
      <div className="about-content">
        {/* História */}
        <section className="about-section">
          <div className="section-content">
            <h2>A História do João Macarrão</h2>
            <p>
              Fundado em 1985, o João Macarrão nasceu do sonho de João Silva, um apaixonado 
              pela culinária italiana e pelos frutos do mar do nosso litoral. Filho de 
              imigrantes italianos, João cresceu cercado pelos aromas e sabores da cozinha 
              tradicional, mas sempre com aquele toque especial dos ingredientes frescos do mar.
            </p>
            <p>
              O que começou como um pequeno restaurante familiar, se tornou referência em 
              massas artesanais e frutos do mar na região. Cada prato é preparado com o mesmo 
              cuidado e dedicação que João aprendeu com sua nonna, mantendo viva a tradição 
              italiana enquanto celebra a riqueza do nosso litoral.
            </p>
          </div>
          <div className="section-image">
            <div className="image-placeholder">
              <Heart size={64} />
              <p>Paixão pela culinária desde 1985</p>
            </div>
          </div>
        </section>

        {/* Valores */}
        <section className="values-section">
          <h2>Nossos Valores</h2>
          <div className="values-grid">
            <div className="value-card">
              <div className="value-icon">
                <Leaf size={40} />
              </div>
              <h3>Ingredientes Frescos</h3>
              <p>
                Trabalhamos apenas com ingredientes selecionados e da melhor qualidade. 
                Nossos frutos do mar são frescos e nossa massa é feita artesanalmente 
                todos os dias.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Award size={40} />
              </div>
              <h3>Tradição e Qualidade</h3>
              <p>
                Mantemos as receitas tradicionais da culinária italiana, passadas de 
                geração em geração, garantindo autenticidade e sabor incomparável em 
                cada prato.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Users size={40} />
              </div>
              <h3>Família e Acolhimento</h3>
              <p>
                Mais que um restaurante, somos uma família. Cada cliente é recebido com 
                carinho e atenção, fazendo com que todos se sintam em casa.
              </p>
            </div>

            <div className="value-card">
              <div className="value-icon">
                <Heart size={40} />
              </div>
              <h3>Amor em Cada Prato</h3>
              <p>
                Preparamos cada refeição com dedicação e paixão, como se estivéssemos 
                cozinhando para nossa própria família. Isso faz toda a diferença.
              </p>
            </div>
          </div>
        </section>

        {/* Compromisso */}
        <section className="commitment-section">
          <div className="commitment-content">
            <h2>Nosso Compromisso</h2>
            <div className="commitment-list">
              <div className="commitment-item">
                <span className="commitment-number">01</span>
                <div>
                  <h3>Sustentabilidade</h3>
                  <p>Respeitamos o meio ambiente e apoiamos fornecedores locais comprometidos com práticas sustentáveis.</p>
                </div>
              </div>
              <div className="commitment-item">
                <span className="commitment-number">02</span>
                <div>
                  <h3>Acessibilidade</h3>
                  <p>Nosso espaço e serviços são acessíveis a todos, garantindo que todos possam desfrutar de nossas delícias.</p>
                </div>
              </div>
              <div className="commitment-item">
                <span className="commitment-number">03</span>
                <div>
                  <h3>Inovação</h3>
                  <p>Respeitamos a tradição, mas também inovamos, criando novos pratos e experiências para nossos clientes.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="about-cta">
          <h2>Venha nos Conhecer!</h2>
          <p>Estamos te esperando para uma experiência gastronômica inesquecível</p>
          <div className="cta-buttons">
            <a href="/" className="btn btn-primary btn-lg">
              Ver Cardápio
            </a>
            <a href="/contact" className="btn btn-outline btn-lg">
              Entre em Contato
            </a>
          </div>
        </section>
      </div>

      <style>{`
        .about-page {
          min-height: 100vh;
        }

        /* Hero Section */
        .about-hero {
          position: relative;
          min-height: 600px;
          display: flex;
          align-items: center;
          justify-content: center;
          /* Gradiente oceânico: do azul profundo ao azul claro */
          background: linear-gradient(180deg, 
            #001f3f 0%,     /* Azul marinho profundo */
            #0074D9 35%,    /* Azul oceano médio */
            #39CCCC 65%,    /* Azul turquesa */
            #7FDBFF 100%    /* Azul claro do horizonte */
          );
          color: #001f3f; /* Azul marinho */
          padding: 4rem 1.5rem;
          text-align: center;
          overflow: hidden;
        }

        .hero-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          /* Efeito de ondas do mar */
          background-image: 
            /* Ondas sutis */
            radial-gradient(ellipse 800px 300px at 50% 100%, rgba(127, 219, 255, 0.3) 0%, transparent 100%),
            radial-gradient(ellipse 600px 200px at 30% 80%, rgba(57, 204, 204, 0.2) 0%, transparent 100%),
            radial-gradient(ellipse 700px 250px at 70% 90%, rgba(0, 116, 217, 0.2) 0%, transparent 100%),
            /* Textura de espuma */
            url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23FFFFFF' fill-opacity='0.03'%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3Ccircle cx='40' cy='30' r='3'/%3E%3Ccircle cx='60' cy='25' r='2'/%3E%3Ccircle cx='80' cy='35' r='2.5'/%3E%3Ccircle cx='30' cy='50' r='2'/%3E%3Ccircle cx='70' cy='55' r='3'/%3E%3Ccircle cx='50' cy='70' r='2'/%3E%3Ccircle cx='85' cy='65' r='2'/%3E%3Ccircle cx='15' cy='80' r='2.5'/%3E%3C/g%3E%3C/svg%3E");
          opacity: 1;
          z-index: 0;
          animation: oceanMovement 20s ease-in-out infinite;
        }

        /* Animação de movimento oceânico */
        @keyframes oceanMovement {
          0%, 100% {
            transform: translateY(0) scale(1);
          }
          50% {
            transform: translateY(-10px) scale(1.02);
          }
        }

        .about-hero-content {
          position: relative;
          z-index: 2;
          max-width: 900px;
        }

        .about-hero-content h1 {
          font-family: var(--font-heading);
          font-size: 3.5rem;
          font-weight: 800;
          color: var(--color-primary);
          margin: 0 0 1rem 0;
          text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.4);
        }

        .hero-subtitle {
          font-family: var(--font-accent);
          font-size: 1.5rem;
          font-style: italic;
          color: #001f3f; /* Azul marinho */
          text-shadow: none; /* Garantir que não há outline */
        }

        /* Hero Decorations */
        .hero-decoration {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          z-index: 1;
        }

        .decoration-wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 150px;
          z-index: 1;
        }

        /* Ondas animadas do mar */
        .decoration-wave::before,
        .decoration-wave::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 200%;
          height: 100%;
          background-repeat: repeat-x;
          animation: waveAnimation 25s linear infinite;
        }

        .decoration-wave {
          background-image: 
            url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,70 Q25,40 50,70 T100,70 L100,100 L0,100 Z' fill='rgba(255,255,255,0.1)'/%3E%3C/svg%3E");
          background-repeat: repeat-x;
          animation: waveAnimation 30s linear infinite reverse;
        }

        .decoration-wave::before {
          background-image: 
            url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,50 Q25,20 50,50 T100,50 L100,100 L0,100 Z' fill='rgba(255,255,255,0.3)'/%3E%3C/svg%3E");
          animation-delay: 0s;
        }

        .decoration-wave::after {
          background-image: 
            url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,60 Q25,30 50,60 T100,60 L100,100 L0,100 Z' fill='rgba(255,255,255,0.2)'/%3E%3C/svg%3E");
          animation-delay: -12.5s;
        }

        @keyframes waveAnimation {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* Bolhas decorativas */
        .decoration-bubbles {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
        }

        .bubble {
          position: absolute;
          font-size: 2rem;
          opacity: 0.6;
          animation: bubbleFloat 15s ease-in-out infinite;
        }

        .bubble-1 {
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }

        .bubble-2 {
          top: 60%;
          right: 15%;
          animation-delay: -5s;
        }

        .bubble-3 {
          top: 40%;
          left: 80%;
          animation-delay: -10s;
        }

        .bubble-4 {
          top: 15%;
          right: 25%;
          animation-delay: -2s;
        }

        .bubble-5 {
          top: 70%;
          left: 20%;
          animation-delay: -7s;
        }

        .bubble-6 {
          top: 30%;
          left: 60%;
          animation-delay: -12s;
        }

        .bubble-7 {
          top: 80%;
          right: 40%;
          animation-delay: -3s;
        }

        .bubble-8 {
          top: 10%;
          left: 40%;
          animation-delay: -8s;
        }

        .bubble-9 {
          top: 50%;
          right: 5%;
          animation-delay: -15s;
        }

        .bubble-10 {
          top: 25%;
          left: 5%;
          animation-delay: -4s;
        }

        @keyframes bubbleFloat {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.8;
          }
        }

        /* Main Content */
        .about-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 1.5rem;
        }

        .about-section {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          align-items: center;
          margin-bottom: 6rem;
        }

        .section-content h2 {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          color: var(--color-primary);
          margin-bottom: 1.5rem;
        }

        .section-content p {
          font-size: 1.125rem;
          line-height: 1.8;
          color: var(--color-text-primary);
          margin-bottom: 1.5rem;
        }

        .image-placeholder {
          background: linear-gradient(135deg, var(--color-primary-light), var(--color-secondary-light));
          border-radius: 16px;
          padding: 3rem;
          text-align: center;
          color: white;
          min-height: 300px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .image-placeholder p {
          margin-top: 1rem;
          font-size: 1.25rem;
          font-weight: 600;
        }

        /* Values Section */
        .values-section {
          margin-bottom: 6rem;
        }

        .values-section h2 {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          color: var(--color-primary);
          text-align: center;
          margin-bottom: 3rem;
        }

        .values-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .value-card {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .value-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
        }

        .value-icon {
          width: 80px;
          height: 80px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem;
          color: white;
        }

        .value-card h3 {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--color-secondary);
          margin-bottom: 1rem;
          text-align: center;
        }

        .value-card p {
          color: var(--color-text-light);
          line-height: 1.6;
          text-align: center;
        }

        /* Commitment Section */
        .commitment-section {
          background: var(--color-bg-paper);
          padding: 4rem 2rem;
          border-radius: 16px;
          margin-bottom: 4rem;
        }

        .commitment-content h2 {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          color: var(--color-primary);
          text-align: center;
          margin-bottom: 3rem;
        }

        .commitment-list {
          max-width: 800px;
          margin: 0 auto;
        }

        .commitment-item {
          display: flex;
          gap: 2rem;
          align-items: flex-start;
          margin-bottom: 2.5rem;
        }

        .commitment-number {
          font-size: 3rem;
          font-weight: 800;
          color: var(--color-primary);
          opacity: 0.3;
          line-height: 1;
        }

        .commitment-item h3 {
          font-size: 1.5rem;
          color: var(--color-secondary);
          margin-bottom: 0.5rem;
        }

        .commitment-item p {
          color: var(--color-text-light);
          line-height: 1.6;
        }

        /* CTA Section */
        .about-cta {
          text-align: center;
          padding: 4rem 2rem;
          background: linear-gradient(135deg, rgba(0, 116, 217, 0.1), rgba(57, 204, 204, 0.1));
          border-radius: 16px;
        }

        .about-cta h2 {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          color: var(--color-primary);
          margin-bottom: 1rem;
        }

        .about-cta p {
          font-size: 1.25rem;
          color: var(--color-text-secondary);
          margin-bottom: 2rem;
        }

        .cta-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .about-hero-content h1 {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1.25rem;
          }

          .about-section {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .section-content h2,
          .values-section h2,
          .commitment-content h2,
          .about-cta h2 {
            font-size: 2rem;
          }

          .values-grid {
            grid-template-columns: 1fr;
          }

          .commitment-item {
            flex-direction: column;
            gap: 1rem;
          }

          .cta-buttons {
            flex-direction: column;
          }

          .cta-buttons .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default AboutPage;


/**
 * Página de Contato
 * João Macarrão - Sistema de Contato
 */
import React from 'react';
import { Mail, Phone, MapPin, Clock, Instagram } from 'lucide-react';
import { ContactForm } from '../components/contact/ContactForm';

export const ContactPage: React.FC = () => {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <header className="contact-header">
          <h1>Entre em Contato</h1>
          <p>Estamos aqui para ajudar! Envie sua mensagem e responderemos em breve.</p>
        </header>

        <div className="contact-content">
          <div className="contact-info">
            <h2>Informações da Empresa</h2>

            <div className="info-item">
              <MapPin size={24} />
              <div>
                <strong>Endereço</strong>
                <address>
                  Av. Anchieta, 2969 - Maitinga<br />
                  Bertioga - SP<br />
                  CEP: 11251-175<br />
                  <small>Centro Comercial Maitinga</small>
                </address>
                <a 
                  href="https://www.google.com/maps/place/5V8G%2BQ4+Maitinga,+Bertioga+-+SP/@-23.8329375,-46.1246875,17z"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{marginTop: '0.5rem', display: 'inline-block', color: '#007bff'}}
                >
                  📍 Ver no mapa
                </a>
              </div>
            </div>

            <div className="info-item">
              <Phone size={24} />
              <div>
                <strong>WhatsApp</strong>
                <p>
                  <a 
                    href="https://wa.me/5513981669000" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={{color: '#007bff'}}
                  >
                    (13) 98166-9000
                  </a>
                </p>
              </div>
            </div>

            <div className="info-item">
              <Instagram size={24} />
              <div>
                <strong>Instagram</strong>
                <p>
                  <a 
                    href="https://www.instagram.com/joaomacarrao013?igsh=MTh3MnBoeWdhMmZtMg=="
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{color: '#007bff'}}
                  >
                    @joaomacarrao013
                  </a>
                </p>
              </div>
            </div>

            <div className="info-item">
              <span style={{fontSize: '24px'}}>🍽️</span>
              <div>
                <strong>iFood</strong>
                <p>
                  <a 
                    href="https://www.ifood.com.br/delivery/bertioga-sp/joao-macarrao-maitinga/5fd00482-a61c-48d6-a25a-a2edae29d59f?UTM_Medium=share"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{color: '#007bff'}}
                  >
                    Faça seu pedido pelo iFood
                  </a>
                </p>
              </div>
            </div>

            <div className="info-item">
              <Clock size={24} />
              <div>
                <strong>Horário de Funcionamento</strong>
                <p>
                  <strong>Terça a Sábado:</strong> 18:00 - 23:00<br />
                  <strong>Domingo e Segunda:</strong> Fechado
                </p>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;


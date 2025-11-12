/**
 * Página do Carrinho
 * João Macarrão - Sistema de Carrinho
 */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCartStore } from '../stores/cartStore';
import { CartItem } from '../components/cart/CartItem';
import { CartSummary } from '../components/cart/CartSummary';
import './CartPage.css';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore();

  const handleClearCart = () => {
    if (window.confirm('Deseja realmente limpar o carrinho?')) {
      clearCart();
    }
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        <header className="cart-header">
          <button
            onClick={() => navigate('/')}
            className="btn-back"
            aria-label="Voltar para página inicial"
          >
            <ArrowLeft size={20} />
            Voltar
          </button>
          <h1 className="cart-title">
            <ShoppingCart size={32} />
            Meu Carrinho
          </h1>
        </header>

        <div className="cart-content">
          <div className="cart-items">
            <div className="cart-items-header">
              <h2 className="cart-items-title">
                Itens no Carrinho ({items.length})
              </h2>
            </div>

            {items.length === 0 ? (
              <div className="empty-cart">
                <div className="empty-cart-icon">🛒</div>
                <h3 className="empty-cart-title">Carrinho Vazio</h3>
                <p className="empty-cart-message">
                  Adicione alguns pratos deliciosos ao seu carrinho!
                </p>
                <button
                  onClick={() => navigate('/')}
                  className="btn-browse"
                >
                  Ver Cardápio
                </button>
              </div>
            ) : (
              <ul className="cart-items-list">
                {items.map((item) => (
                  <li key={`${item.dish.id}-${item.notes || 'default'}`}>
                    <CartItem item={item} />
                  </li>
                ))}
              </ul>
            )}

            {items.length > 0 && (
              <div className="cart-actions">
                <button
                  onClick={handleClearCart}
                  className="btn-clear"
                  aria-label="Limpar carrinho"
                >
                  Limpar Carrinho
                </button>
                <button
                  onClick={handleCheckout}
                  className="btn-checkout"
                  aria-label="Finalizar pedido"
                >
                  Finalizar Pedido
                </button>
              </div>
            )}
          </div>

          <CartSummary />
        </div>
      </div>
    </div>
  );
};

export default CartPage;
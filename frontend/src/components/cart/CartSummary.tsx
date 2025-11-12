/**
 * Componente de resumo do carrinho
 * João Macarrão - Sistema de Carrinho
 */
import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '../../stores/cartStore';
import { useNavigate } from 'react-router-dom';
import './CartSummary.css';

interface CartSummaryProps {
  showCheckoutButton?: boolean;
  className?: string;
}

export const CartSummary: React.FC<CartSummaryProps> = ({
  showCheckoutButton = true,
  className = ''
}) => {
  const navigate = useNavigate();
  const { items, deliveryFee, subtotal, total, itemsCount } = useCartStore();

  const subtotalValue = subtotal();
  const totalValue = total();
  const count = itemsCount();

  if (items.length === 0) {
    return (
      <div className={`cart-summary empty ${className}`}>
        <div className="empty-cart">
          <ShoppingCart size={48} />
          <p>Seu carrinho está vazio</p>
          <button
            onClick={() => navigate('/menu')}
            className="btn-browse"
          >
            Ver Cardápio
          </button>
        </div>

      </div>
    );
  }

  return (
    <div className={`cart-summary ${className}`}>
      <h3 className="summary-title">Resumo do Pedido</h3>

      <div className="summary-row">
        <span>Itens ({count})</span>
        <span>R$ {subtotalValue.toFixed(2)}</span>
      </div>

      <div className="summary-row">
        <span>Taxa de Entrega</span>
        <span>R$ {deliveryFee.toFixed(2)}</span>
      </div>

      <div className="summary-divider" />

      <div className="summary-row total">
        <span>Total</span>
        <span>R$ {totalValue.toFixed(2)}</span>
      </div>

      {showCheckoutButton && (
        <button
          onClick={() => navigate('/checkout')}
          className="btn-checkout"
          aria-label="Ir para o checkout"
        >
          Finalizar Pedido
        </button>
      )}

    </div>
  );
};


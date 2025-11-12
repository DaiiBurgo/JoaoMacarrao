/**
 * Componente de item do carrinho
 * João Macarrão - Sistema de Carrinho
 */
import React from 'react';
import { Minus, Plus, Trash2, Edit } from 'lucide-react';
import type { CartItem as CartItemType } from '../../types/order';
import { useCartStore } from '../../stores/cartStore';
import './CartItem.css';

interface CartItemProps {
  item: CartItemType;
  editable?: boolean;
}

export const CartItem: React.FC<CartItemProps> = ({ item, editable = true }) => {
  const { updateQuantity, removeItem, updateNotes } = useCartStore();
  const [isEditingNotes, setIsEditingNotes] = React.useState(false);
  const [notesValue, setNotesValue] = React.useState(item.notes || '');

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) {
      if (confirm('Deseja remover este item do carrinho?')) {
        removeItem(item.dish.id);
      }
      return;
    }
    updateQuantity(item.dish.id, newQuantity);
  };

  const handleSaveNotes = () => {
    updateNotes(item.dish.id, notesValue);
    setIsEditingNotes(false);
  };

  const itemTotal = item.dish.price * item.quantity;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        {item.dish.image ? (
          <img src={item.dish.image} alt={item.dish.name} />
        ) : (
          <div className="cart-item-placeholder">🍝</div>
        )}
      </div>

      <div className="cart-item-details">
        <h3 className="cart-item-name">{item.dish.name}</h3>
        <p className="cart-item-description">{item.dish.description}</p>
        
        {item.notes && !isEditingNotes && (
          <p className="cart-item-notes">
            <strong>Observações:</strong> {item.notes}
          </p>
        )}

        {isEditingNotes && (
          <div className="cart-item-notes-edit">
            <textarea
              value={notesValue}
              onChange={(e) => setNotesValue(e.target.value)}
              placeholder="Observações do pedido..."
              rows={2}
              aria-label="Observações do item"
            />
            <div className="notes-actions">
              <button
                onClick={handleSaveNotes}
                className="btn-save"
                aria-label="Salvar observações"
              >
                Salvar
              </button>
              <button
                onClick={() => {
                  setNotesValue(item.notes || '');
                  setIsEditingNotes(false);
                }}
                className="btn-cancel"
                aria-label="Cancelar edição"
              >
                Cancelar
              </button>
            </div>
          </div>
        )}

        {editable && !isEditingNotes && (
          <button
            onClick={() => setIsEditingNotes(true)}
            className="btn-edit-notes"
            aria-label="Editar observações"
          >
            <Edit size={14} />
            <span>Adicionar observações</span>
          </button>
        )}
      </div>

      <div className="cart-item-actions">
        <p className="cart-item-price">
          R$ {item.dish.price.toFixed(2)}
        </p>

        {editable && (
          <div className="cart-item-quantity">
            <button
              onClick={() => handleQuantityChange(item.quantity - 1)}
              className="btn-quantity"
              aria-label="Diminuir quantidade"
            >
              <Minus size={16} />
            </button>
            <span className="quantity-value" aria-label={`Quantidade: ${item.quantity}`}>
              {item.quantity}
            </span>
            <button
              onClick={() => handleQuantityChange(item.quantity + 1)}
              className="btn-quantity"
              aria-label="Aumentar quantidade"
            >
              <Plus size={16} />
            </button>
          </div>
        )}

        {!editable && (
          <p className="quantity-display">
            Quantidade: {item.quantity}
          </p>
        )}

        <p className="cart-item-total">
          <strong>R$ {itemTotal.toFixed(2)}</strong>
        </p>

        {editable && (
          <button
            onClick={() => removeItem(item.dish.id)}
            className="btn-remove"
            aria-label="Remover item do carrinho"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>

    </div>
  );
};


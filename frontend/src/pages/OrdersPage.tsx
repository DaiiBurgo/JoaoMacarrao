/**
 * Página de Histórico de Pedidos
 * João Macarrão - Sistema de Pedidos
 */
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Package, XCircle, ChevronRight } from 'lucide-react';
import { orderService } from '../services/order.service';
import type { Order } from '../types/order';
import { OrderStatusDisplay, OrderStatusIcon } from '../types/order';
import './OrdersPage.css';

export const OrdersPage: React.FC = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getMyOrders();
      setOrders(data.results);
    } catch (err: any) {
      setError(err.message || 'Erro ao carregar pedidos');
    } finally {
      setLoading(false);
    }
  };

  const handleReorder = (order: Order) => {
    // Implementar lógica de reordenação
    console.log('Reordenar pedido:', order);
  };

  const handleViewDetails = (order: Order) => {
    // Implementar visualização de detalhes
    console.log('Ver detalhes do pedido:', order);
  };

  if (loading) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="loading">
            <div className="loading-spinner"></div>
            <p>Carregando seus pedidos...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-page">
        <div className="orders-container">
          <div className="error">
            <XCircle size={20} />
            {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="orders-container">
        <header className="orders-header">
          <button
            onClick={() => navigate('/')}
            className="btn-back"
            aria-label="Voltar para página inicial"
          >
            <ChevronRight size={20} />
            Voltar
          </button>
          <h1 className="orders-title">
            <Package size={32} />
            Meus Pedidos
          </h1>
        </header>

        <div className="orders-content">
          {orders.length === 0 ? (
            <div className="empty-orders">
              <div className="empty-orders-icon">📦</div>
              <h2 className="empty-orders-title">Nenhum Pedido Encontrado</h2>
              <p className="empty-orders-message">
                Você ainda não fez nenhum pedido. Que tal experimentar nossos pratos deliciosos?
              </p>
              <button
                onClick={() => navigate('/')}
                className="btn-browse"
              >
                Ver Cardápio
              </button>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-header">
                    <div className="order-info">
                      <h3 className="order-number">Pedido #{order.id}</h3>
                      <p className="order-date">
                        {new Date(order.created_at).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                    <div className={`order-status ${order.status}`}>
                      {OrderStatusIcon[order.status]}
                      {OrderStatusDisplay[order.status]}
                    </div>
                  </div>

                  <div className="order-body">
                    <div className="order-items">
                      {order.items.map((item) => (
                        <div key={item.id} className="order-item">
                          <img
                            src={item.dish_name || '/images/placeholder-dish.jpg'}
                            alt={item.dish_name}
                            className="order-item-image"
                          />
                          <div className="order-item-info">
                            <div className="order-item-name">{item.dish_name}</div>
                            <div className="order-item-price">
                              R$ {item.unit_price.toFixed(2)} x {item.quantity}
                            </div>
                          </div>
                          <div className="order-item-quantity">
                            R$ {item.subtotal.toFixed(2)}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="order-totals">
                      <div className="total-row">
                        <span>Subtotal:</span>
                        <span>R$ {order.subtotal.toFixed(2)}</span>
                      </div>
                      <div className="total-row">
                        <span>Taxa de Entrega:</span>
                        <span>R$ {order.delivery_fee.toFixed(2)}</span>
                      </div>
                      <div className="total-row final">
                        <span>Total:</span>
                        <span>R$ {order.total.toFixed(2)}</span>
                      </div>
                    </div>

                    <div className="order-actions">
                      <button
                        onClick={() => handleViewDetails(order)}
                        className="btn-action btn-outline"
                      >
                        Ver Detalhes
                      </button>
                      {order.status === 'delivered' && (
                        <button
                          onClick={() => handleReorder(order)}
                          className="btn-action btn-primary"
                        >
                          Pedir Novamente
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;
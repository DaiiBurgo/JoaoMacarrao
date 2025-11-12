/**
 * Página de Checkout
 * João Macarrão - Sistema de Checkout e Pagamento
 */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, Loader } from 'lucide-react';
import { useCartStore } from '../stores/cartStore';
// import { CartItem } from '../components/cart/CartItem';
import { PaymentOptions } from '../components/payment/PaymentOptions';
import { PaymentGateway } from '../components/payment/PaymentGateway';
import { orderService } from '../services/order.service';
import { paymentService } from '../services/payment.service';
import type { PaymentMethodType, PaymentResponse } from '../types/payment';
import './CheckoutPage.css';
import type { OrderCreateData, PaymentMethod } from '../types/order';

type CheckoutStep = 'delivery' | 'payment_method' | 'payment_process' | 'success' | 'error';

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { items, subtotal, total, clearCart } = useCartStore();

  const [currentStep, setCurrentStep] = useState<CheckoutStep>('delivery');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Dados do formulário
  const [deliveryData, setDeliveryData] = useState({
    name: '',
    phone: '',
    address: '',
    neighborhood: '',
    city: '',
    zipCode: '',
    deliveryType: 'delivery' as 'delivery' | 'pickup',
    deliveryTime: '',
    notes: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType | null>(null);
  const [paymentData, setPaymentData] = useState<PaymentResponse | null>(null);

  const handleDeliveryChange = (field: string, value: string) => {
    setDeliveryData(prev => ({ ...prev, [field]: value }));
  };

  const handlePaymentMethodSelect = (method: PaymentMethodType) => {
    setPaymentMethod(method);
    setCurrentStep('payment_process');
  };

  const handleCreateOrder = async () => {
    if (!paymentMethod) return;

    setLoading(true);
    setError(null);

    try {
      // Criar pedido
      const orderData: OrderCreateData = {
        items: items.map(item => ({
          dish_id: item.dish.id,
          quantity: item.quantity,
          notes: item.notes
        })),
        delivery_address: deliveryData.address,
        delivery_city: deliveryData.city,
        delivery_zip_code: deliveryData.zipCode,
        delivery_fee: 5.00,
        notes: deliveryData.notes,
        payment_method: paymentMethod as PaymentMethod
      };

      const order = await orderService.createOrder(orderData);

      // Criar pagamento
      const payment = await paymentService.createPayment({
        order_id: order.id,
        payment_method: paymentMethod
      });

      setPaymentData(payment);
      setCurrentStep('payment_process');
    } catch (err: any) {
      setError(err.message || 'Erro ao criar pedido');
      setCurrentStep('error');
    } finally {
      setLoading(false);
    }
  };

  const handlePaymentSuccess = () => {
    setCurrentStep('success');
    clearCart();
  };

  const handlePaymentError = (error: string) => {
    setError(error);
    setCurrentStep('error');
  };

  const handleContinue = () => {
    if (currentStep === 'delivery') {
      setCurrentStep('payment_method');
    } else if (currentStep === 'payment_method') {
      handleCreateOrder();
    }
  };

  const handleBack = () => {
    if (currentStep === 'payment_method') {
      setCurrentStep('delivery');
    } else if (currentStep === 'payment_process') {
      setCurrentStep('payment_method');
    }
  };

  // Render vazio se carrinho estiver vazio
  if (items.length === 0) {
    return (
      <div className="checkout-page">
        <div className="empty-cart">
          <h2>Carrinho Vazio</h2>
          <p>Adicione itens ao carrinho para fazer um pedido.</p>
          <button onClick={() => navigate('/menu')} className="btn-menu">
            Ver Cardápio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <header className="checkout-header">
          <h1>Finalizar Pedido</h1>
        </header>

        {/* Progress Steps */}
        <div className="progress-steps">
          <div className={`step ${currentStep === 'delivery' ? 'active' : currentStep === 'payment_method' ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <span>Entrega</span>
          </div>
          <div className="step-line" />
          <div className={`step ${currentStep === 'payment_method' ? 'active' : ['payment_process', 'success'].includes(currentStep) ? 'completed' : ''}`}>
            <div className="step-number">2</div>
            <span>Pagamento</span>
          </div>
          <div className="step-line" />
          <div className={`step ${currentStep === 'payment_process' ? 'active' : currentStep === 'success' ? 'completed' : ''}`}>
            <div className="step-number">3</div>
            <span>Confirmação</span>
          </div>
        </div>

        <div className="checkout-content">
          <div className="checkout-form">
            {error && (
              <div className="error">
                <XCircle size={20} />
                {error}
              </div>
            )}

            {currentStep === 'delivery' && (
              <div className="form-section">
                <h2>Dados de Entrega</h2>
                
                <div className="form-group">
                  <label htmlFor="name">Nome Completo *</label>
                  <input
                    id="name"
                    type="text"
                    value={deliveryData.name}
                    onChange={(e) => handleDeliveryChange('name', e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Telefone *</label>
                  <input
                    id="phone"
                    type="tel"
                    value={deliveryData.phone}
                    onChange={(e) => handleDeliveryChange('phone', e.target.value)}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="deliveryType">Tipo de Entrega *</label>
                  <div className="delivery-options">
                    <div className={`delivery-option ${deliveryData.deliveryType === 'delivery' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        id="delivery"
                        name="deliveryType"
                        value="delivery"
                        checked={deliveryData.deliveryType === 'delivery'}
                        onChange={(e) => handleDeliveryChange('deliveryType', e.target.value)}
                      />
                      <div className="delivery-option-info">
                        <div className="delivery-option-title">Entrega</div>
                        <div className="delivery-option-description">Entregamos no seu endereço</div>
                      </div>
                    </div>
                    <div className={`delivery-option ${deliveryData.deliveryType === 'pickup' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        id="pickup"
                        name="deliveryType"
                        value="pickup"
                        checked={deliveryData.deliveryType === 'pickup'}
                        onChange={(e) => handleDeliveryChange('deliveryType', e.target.value)}
                      />
                      <div className="delivery-option-info">
                        <div className="delivery-option-title">Retirada</div>
                        <div className="delivery-option-description">Retire no restaurante</div>
                      </div>
                    </div>
                  </div>
                </div>

                {deliveryData.deliveryType === 'delivery' && (
                  <>
                    <div className="form-group">
                      <label htmlFor="address">Endereço *</label>
                      <input
                        id="address"
                        type="text"
                        value={deliveryData.address}
                        onChange={(e) => handleDeliveryChange('address', e.target.value)}
                        required
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="neighborhood">Bairro *</label>
                        <input
                          id="neighborhood"
                          type="text"
                          value={deliveryData.neighborhood}
                          onChange={(e) => handleDeliveryChange('neighborhood', e.target.value)}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="city">Cidade *</label>
                        <input
                          id="city"
                          type="text"
                          value={deliveryData.city}
                          onChange={(e) => handleDeliveryChange('city', e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="zipCode">CEP *</label>
                      <input
                        id="zipCode"
                        type="text"
                        value={deliveryData.zipCode}
                        onChange={(e) => handleDeliveryChange('zipCode', e.target.value)}
                        required
                      />
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label htmlFor="deliveryTime">Horário de Entrega</label>
                  <select
                    id="deliveryTime"
                    value={deliveryData.deliveryTime}
                    onChange={(e) => handleDeliveryChange('deliveryTime', e.target.value)}
                  >
                    <option value="">Selecione um horário</option>
                    <option value="asap">O mais rápido possível</option>
                    <option value="30min">Em 30 minutos</option>
                    <option value="1h">Em 1 hora</option>
                    <option value="2h">Em 2 horas</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="notes">Observações</label>
                  <textarea
                    id="notes"
                    value={deliveryData.notes}
                    onChange={(e) => handleDeliveryChange('notes', e.target.value)}
                    placeholder="Alguma observação especial para o pedido?"
                  />
                </div>
              </div>
            )}

            {currentStep === 'payment_method' && (
              <div className="form-section">
                <h2>Forma de Pagamento</h2>
                <PaymentOptions
                  selectedMethod={paymentMethod}
                  onSelectMethod={handlePaymentMethodSelect}
                />
              </div>
            )}

            {currentStep === 'payment_process' && paymentData && (
              <div className="form-section">
                <h2>Pagamento</h2>
                <PaymentGateway
                  paymentData={paymentData}
                  onSuccess={handlePaymentSuccess}
                  onError={handlePaymentError}
                />
              </div>
            )}

            {currentStep === 'success' && (
              <div className="form-section">
                <div className="success">
                  <CheckCircle size={20} />
                  <h2>Pedido Realizado com Sucesso!</h2>
                  <p>Seu pedido foi confirmado e está sendo preparado.</p>
                  <button onClick={() => navigate('/orders')} className="btn-continue">
                    Ver Meus Pedidos
                  </button>
                </div>
              </div>
            )}

            {currentStep === 'error' && (
              <div className="form-section">
                <div className="error">
                  <XCircle size={20} />
                  <h2>Erro no Pedido</h2>
                  <p>Ocorreu um erro ao processar seu pedido. Tente novamente.</p>
                  <button onClick={() => setCurrentStep('delivery')} className="btn-continue">
                    Tentar Novamente
                  </button>
                </div>
              </div>
            )}

            {currentStep !== 'success' && currentStep !== 'error' && currentStep !== 'payment_process' && (
              <div className="checkout-actions">
                <button onClick={handleBack} className="btn-back">
                  <ArrowLeft size={20} />
                  Voltar
                </button>
                <button
                  onClick={handleContinue}
                  disabled={loading}
                  className="btn-continue"
                >
                  {loading ? (
                    <>
                      <Loader className="spinner" size={18} />
                      Processando...
                    </>
                  ) : (
                    'Continuar'
                  )}
                </button>
              </div>
            )}
          </div>

          <div className="order-summary">
            <h2>Resumo do Pedido</h2>
            <div className="order-items">
              {items.map((item) => (
                <div key={`${item.dish.id}-${item.notes || 'default'}`} className="order-item">
                  <img
                    src={item.dish.image || '/images/placeholder-dish.jpg'}
                    alt={item.dish.name}
                    className="order-item-image"
                  />
                  <div className="order-item-info">
                    <div className="order-item-name">{item.dish.name}</div>
                    <div className="order-item-price">
                      R$ {item.dish.price.toFixed(2)} x {item.quantity}
                    </div>
                  </div>
                  <div className="order-item-quantity">
                    R$ {(item.dish.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            <div className="order-totals">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>R$ {subtotal().toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Taxa de Entrega:</span>
                <span>R$ 5.00</span>
              </div>
              <div className="total-row final">
                <span>Total:</span>
                <span>R$ {total().toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
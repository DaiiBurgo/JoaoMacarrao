/**
 * Componente de seleção de método de pagamento
 * João Macarrão - Sistema de Pagamentos
 */
import React from 'react';
import { CreditCard, Smartphone, DollarSign } from 'lucide-react';
import type { PaymentMethodType } from '../../types/payment';
import './PaymentOptions.css';

interface PaymentOptionsProps {
  selectedMethod: PaymentMethodType | null;
  onSelectMethod: (method: PaymentMethodType) => void;
  disabled?: boolean;
}

const paymentMethods: { value: PaymentMethodType; label: string; icon: React.ReactNode; description: string }[] = [
  {
    value: 'pix',
    label: 'PIX',
    icon: <Smartphone size={24} />,
    description: 'Pagamento instantâneo via QR Code'
  },
  {
    value: 'credit_card',
    label: 'Cartão de Crédito',
    icon: <CreditCard size={24} />,
    description: 'Visa, Mastercard, Elo'
  },
  {
    value: 'cash',
    label: 'Dinheiro',
    icon: <DollarSign size={24} />,
    description: 'Pagamento na entrega'
  }
];

export const PaymentOptions: React.FC<PaymentOptionsProps> = ({
  selectedMethod,
  onSelectMethod,
  disabled = false
}) => {
  return (
    <div className="payment-options">
      <h3>Escolha a forma de pagamento</h3>
      
      <div className="payment-methods-grid">
        {paymentMethods.map((method) => (
          <div
            key={method.value}
            className={`payment-method ${selectedMethod === method.value ? 'selected' : ''} ${disabled ? 'disabled' : ''}`}
            onClick={() => !disabled && onSelectMethod(method.value)}
            role="button"
            tabIndex={disabled ? -1 : 0}
            aria-label={`Selecionar ${method.label}`}
            onKeyDown={(e) => {
              if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
                e.preventDefault();
                onSelectMethod(method.value);
              }
            }}
          >
            <div className="method-icon">
              {method.icon}
            </div>
            <h4 className="method-label">{method.label}</h4>
            <p className="method-description">{method.description}</p>
            {method.value === 'pix' && (
              <span className="method-badge">Popular</span>
            )}
          </div>
        ))}
      </div>

      {selectedMethod && (
        <div className="payment-info">
          {selectedMethod === 'pix' && (
            <>
              <h4>PIX</h4>
              <p>
                <strong>PIX:</strong> Pagamento instantâneo e seguro através do QR Code.
                Disponível 24h por dia, todos os dias da semana.
              </p>
            </>
          )}
          {selectedMethod === 'credit_card' && (
            <>
              <h4>Cartão de Crédito</h4>
              <p>
                <strong>Cartão:</strong> Aceitamos Visa, Mastercard e Elo.
                Seus dados são protegidos com criptografia SSL.
              </p>
            </>
          )}
          {selectedMethod === 'cash' && (
            <>
              <h4>Dinheiro</h4>
              <p>
                <strong>Dinheiro:</strong> O pagamento será realizado no momento
                da entrega. Tenha o valor exato se possível.
              </p>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default PaymentOptions;
/**
 * Componente de gateway de pagamento
 * João Macarrão - Sistema de Pagamentos
 */
import React, { useState } from 'react';
import { QRCode } from 'react-qrcode-logo';
import { Copy, CheckCircle, Loader } from 'lucide-react';
import './PaymentGateway.css';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import type { PaymentResponse, PixPaymentResponse, StripePaymentResponse } from '../../types/payment';

// Só carrega o Stripe se houver uma chave válida
const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripeKey && stripeKey.length > 0 ? loadStripe(stripeKey) : null;

interface PaymentGatewayProps {
  paymentData: PaymentResponse;
  onSuccess: () => void;
  onError: (error: string) => void;
}

// Componente de pagamento PIX
const PixPayment: React.FC<{
  data: PixPaymentResponse;
  onSuccess: () => void;
}> = ({ data, onSuccess }) => {
  const [copied, setCopied] = useState(false);
  const [checking, setChecking] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(data.copy_paste);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Erro ao copiar:', err);
    }
  };

  // Simulação de verificação de pagamento
  const checkPayment = () => {
    setChecking(true);
    // Em produção, você faria polling no backend
    setTimeout(() => {
      setChecking(false);
      // Simula confirmação após 5 segundos
      if (Math.random() > 0.5) {
        onSuccess();
      }
    }, 2000);
  };

  return (
    <div className="pix-payment">
      <h3>Pagar com PIX</h3>
      
      <div className="qr-code-container">
        <div className="qr-code">
          {data.qr_code.startsWith('data:') ? (
            <img src={data.qr_code} alt="QR Code PIX" />
          ) : (
            <QRCode
              value={data.copy_paste}
              size={200}
              ecLevel="H"
            />
          )}
        </div>
      </div>

      <div className="pix-instructions">
        <h4>Como pagar:</h4>
        <ol>
          <li>Abra o app do seu banco</li>
          <li>Escolha Pagar com PIX</li>
          <li>Escaneie o QR Code ou copie o código</li>
          <li>Confirme o pagamento</li>
        </ol>
      </div>

      <div className="copy-paste-section">
        <p className="copy-label">Ou copie o código:</p>
        <div className="copy-container">
          <input
            type="text"
            value={data.copy_paste}
            readOnly
            className="copy-input"
            aria-label="Código PIX"
          />
          <button
            onClick={handleCopy}
            className="btn-copy"
            aria-label={copied ? 'Código copiado' : 'Copiar código'}
          >
            {copied ? <CheckCircle size={20} /> : <Copy size={20} />}
            <span>{copied ? 'Copiado!' : 'Copiar'}</span>
          </button>
        </div>
      </div>

      <button
        onClick={checkPayment}
        disabled={checking}
        className="btn-check-payment"
        aria-label={checking ? 'Verificando pagamento...' : 'Verificar pagamento'}
      >
        {checking ? (
          <>
            <Loader className="spinner" size={18} />
            Verificando...
          </>
        ) : (
          'Verificar Pagamento'
        )}
      </button>

      <p className="payment-note">
        ⏰ Este QR Code expira em 30 minutos
      </p>
    </div>
  );
};

// Componente de pagamento Stripe
const StripePayment: React.FC<{
  data: StripePaymentResponse;
  onSuccess: () => void;
  onError: (error: string) => void;
}> = ({ data, onSuccess, onError }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!stripe || !elements) {
      return;
    }

    setProcessing(true);

    try {
      const { error, paymentMethod } = await stripe.createPaymentMethod({
        type: 'card',
        card: elements.getElement(CardElement)!,
      });

      if (error) {
        onError(error.message || 'Erro no pagamento');
      } else {
        // Aqui você enviaria o paymentMethod para seu backend
        console.log('PaymentMethod:', paymentMethod);
        onSuccess();
      }
    } catch (err) {
      onError('Erro inesperado no pagamento');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="stripe-payment">
      <h3>Pagar com Cartão</h3>
      
      <form onSubmit={handleSubmit}>
        <div className="card-element-container">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>

        <button
          type="submit"
          disabled={!stripe || processing}
          className="btn-pay"
        >
          {processing ? (
            <>
              <Loader className="spinner" size={18} />
              Processando...
            </>
          ) : (
            `Pagar R$ ${data.amount.toFixed(2)}`
          )}
        </button>
      </form>

      <p className="payment-note">
        🔒 Seus dados estão protegidos com criptografia SSL
      </p>
    </div>
  );
};

// Componente principal do gateway
export const PaymentGateway: React.FC<PaymentGatewayProps> = ({
  paymentData,
  onSuccess,
  onError,
}) => {
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');

  const handleSuccess = () => {
    setStatus('success');
    setTimeout(() => onSuccess(), 2000);
  };

  const handleError = (error: string) => {
    setStatus('error');
    onError(error);
  };

  if (status === 'success') {
    return (
      <div className="payment-status">
        <div className="status-icon success">✅</div>
        <h3 className="status-title">Pagamento Confirmado!</h3>
        <p className="status-message">
          Seu pedido foi processado com sucesso. Você receberá uma confirmação por email.
        </p>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="payment-status">
        <div className="status-icon error">❌</div>
        <h3 className="status-title">Erro no Pagamento</h3>
        <p className="status-message">
          Ocorreu um erro ao processar seu pagamento. Tente novamente.
        </p>
        <div className="payment-actions">
          <button onClick={() => setStatus('processing')} className="btn-primary">
            Tentar Novamente
          </button>
        </div>
      </div>
    );
  }

  // Renderiza o componente de pagamento baseado no método
  if (paymentData.payment_method === 'pix') {
    return (
      <PixPayment
        data={paymentData.data as PixPaymentResponse}
        onSuccess={handleSuccess}
      />
    );
  }

  if (paymentData.payment_method === 'credit_card' && stripePromise) {
    return (
      <Elements stripe={stripePromise}>
        <StripePayment
          data={paymentData.data as StripePaymentResponse}
          onSuccess={handleSuccess}
          onError={handleError}
        />
      </Elements>
    );
  }

  return (
    <div className="payment-status">
      <div className="status-icon error">⚠️</div>
      <h3 className="status-title">Método de Pagamento Não Disponível</h3>
      <p className="status-message">
        O método de pagamento selecionado não está disponível no momento.
      </p>
    </div>
  );
};

export default PaymentGateway;
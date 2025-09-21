import React, { useState } from 'react';
import { X, CreditCard, Package } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

const paymentOptions = [
  {
    id: 'single',
    name: 'Single Citation',
    price: '$0.50',
    description: 'Generate one citation',
    amount: '$0.50',
    icon: CreditCard,
  },
  {
    id: 'pack',
    name: 'Citation Pack',
    price: '$4.00',
    description: '10 citations (Save 20%)',
    amount: '$4.00',
    icon: Package,
  },
];

export function PaymentModal({ isOpen, onClose, onPaymentSuccess }: PaymentModalProps) {
  const [selectedOption, setSelectedOption] = useState('single');
  const [isProcessing, setIsProcessing] = useState(false);
  const { createSession } = usePaymentContext();

  if (!isOpen) return null;

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      const option = paymentOptions.find(opt => opt.id === selectedOption)!;
      await createSession(option.amount);
      onPaymentSuccess();
      onClose();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg max-w-md w-full p-6 animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-text-primary">Purchase Citations</h2>
          <button
            onClick={onClose}
            className="btn-ghost p-2"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-text-secondary mb-6">
          Choose a payment option to continue generating citations:
        </p>

        <div className="space-y-3 mb-6">
          {paymentOptions.map((option) => {
            const Icon = option.icon;
            return (
              <label
                key={option.id}
                className={`flex items-center p-4 border rounded-md cursor-pointer transition-colors ${
                  selectedOption === option.id
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="payment-option"
                  value={option.id}
                  checked={selectedOption === option.id}
                  onChange={(e) => setSelectedOption(e.target.value)}
                  className="sr-only"
                />
                <Icon className="h-6 w-6 text-primary mr-3" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-medium text-text-primary">{option.name}</h3>
                    <span className="font-bold text-primary">{option.price}</span>
                  </div>
                  <p className="text-sm text-text-secondary">{option.description}</p>
                </div>
              </label>
            );
          })}
        </div>

        <button
          onClick={handlePayment}
          disabled={isProcessing}
          className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? 'Processing Payment...' : 'Complete Payment'}
        </button>

        <p className="text-xs text-text-secondary text-center mt-4">
          Secure payment powered by blockchain technology
        </p>
      </div>
    </div>
  );
}
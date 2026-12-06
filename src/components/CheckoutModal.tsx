import React, { useState } from 'react';
import {
  X,
  CreditCard,
  Smartphone,
  Wallet,
  CheckCircle2,
  Tag,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { useLearning } from '../context/LearningContext';

type PaymentMethod = 'card' | 'upi' | 'wallet';

export const CheckoutModal: React.FC = () => {
  const { checkoutTarget, closeCheckoutModal, completeCheckout, navigate } = useLearning();

  const [method, setMethod] = useState<PaymentMethod>('card');
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscountPct, setAppliedDiscountPct] = useState(0);
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('09/28');
  const [cardCvc, setCardCvc] = useState('842');
  const [upiId, setUpiId] = useState('alex@okaxis');
  const [walletProvider, setWalletProvider] = useState('Apple Pay');
  const [confirmed, setConfirmed] = useState(false);

  React.useEffect(() => {
    setConfirmed(false);
    setPromoCode('');
    setAppliedDiscountPct(0);
    setPromoFeedback(null);
  }, [checkoutTarget]);

  if (!checkoutTarget) return null;

  const basePrice = checkoutTarget.price;
  const discountAmount = Math.round((basePrice * appliedDiscountPct) / 100);
  const finalTotal = Math.max(0, basePrice - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (code === 'SKILL20') {
      setAppliedDiscountPct(20);
      setPromoFeedback('20% discount applied (SKILL20)');
    } else if (code === 'FORGE50') {
      setAppliedDiscountPct(50);
      setPromoFeedback('50% launch discount applied (FORGE50)');
    } else if (!code) {
      setPromoFeedback('Enter a code such as SKILL20');
    } else {
      setAppliedDiscountPct(0);
      setPromoFeedback('Invalid code. Try SKILL20 for 20% off.');
    }
  };

  const handleConfirmPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    completeCheckout(checkoutTarget);
    setConfirmed(true);
  };

  const handleGoToDashboard = () => {
    closeCheckoutModal();
    navigate('/dashboard');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
        <button
          type="button"
          onClick={closeCheckoutModal}
          aria-label="Close checkout"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
        >
          <X className="h-5 w-5" />
        </button>

        {confirmed ? (
          <div className="py-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h2 id="checkout-modal-title" className="mt-4 text-2xl font-bold text-slate-900">
              Enrollment confirmed
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              You now have full access to <strong>{checkoutTarget.title}</strong>. Your syllabus,
              downloadable templates, and certificate track are ready.
            </p>
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left text-xs text-slate-600 space-y-1.5">
              <div className="flex justify-between">
                <span>Item</span>
                <span className="font-semibold text-slate-900">{checkoutTarget.title}</span>
              </div>
              <div className="flex justify-between">
                <span>Total paid</span>
                <span className="font-semibold text-emerald-700 tabular-nums">
                  ${finalTotal}
                  {checkoutTarget.type === 'pro' ? '/month' : ''}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Status</span>
                <span className="font-semibold text-emerald-700">Active immediately</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleGoToDashboard}
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              <span>Start Learning in Dashboard</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : (
          <>
            <div className="pr-8">
              <div className="text-xs font-semibold text-indigo-600">Secure Checkout</div>
              <h2 id="checkout-modal-title" className="mt-1 text-xl font-bold text-slate-900">
                {checkoutTarget.title}
              </h2>
            </div>

            {/* Order Summary Box */}
            <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <span>
                  {checkoutTarget.type === 'pro'
                    ? 'SkillForge Pro Membership (Monthly)'
                    : 'One-time Course Purchase'}
                </span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  ${basePrice}
                  {checkoutTarget.type === 'pro' ? '/mo' : ''}
                </span>
              </div>
              {appliedDiscountPct > 0 && (
                <div className="mt-1.5 flex items-center justify-between text-xs font-medium text-emerald-700 tabular-nums">
                  <span>Promo discount ({appliedDiscountPct}% off)</span>
                  <span>-${discountAmount}</span>
                </div>
              )}
              <div className="mt-3 flex items-center justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900 tabular-nums">
                <span>Total due today</span>
                <span>
                  ${finalTotal}
                  {checkoutTarget.type === 'pro' ? '/mo' : ''}
                </span>
              </div>
            </div>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyPromo} className="mt-4">
              <label htmlFor="promo-code-input" className="block text-xs font-medium text-slate-600">
                Promo code (try <span className="font-mono font-semibold text-slate-800">SKILL20</span>)
              </label>
              <div className="mt-1.5 flex gap-2">
                <div className="relative flex-1">
                  <Tag
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="promo-code-input"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Enter promo code"
                    className="h-10 w-full rounded-lg border border-slate-300 pl-9 pr-3 text-sm uppercase text-slate-900 placeholder:normal-case focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="h-10 rounded-lg border border-slate-300 bg-white px-4 text-xs font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p
                  className={`mt-1.5 text-xs font-medium ${
                    appliedDiscountPct > 0 ? 'text-emerald-700' : 'text-amber-700'
                  }`}
                >
                  {promoFeedback}
                </p>
              )}
            </form>

            {/* Payment Method Tabs */}
            <div className="mt-5">
              <div className="text-xs font-semibold text-slate-900">Payment method</div>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'card', label: 'Card', icon: CreditCard },
                    { id: 'upi', label: 'UPI', icon: Smartphone },
                    { id: 'wallet', label: 'Wallet', icon: Wallet },
                  ] as Array<{
                    id: PaymentMethod;
                    label: string;
                    icon: React.ComponentType<{ className?: string }>;
                  }>
                ).map((item) => {
                  const Icon = item.icon;
                  const active = method === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setMethod(item.id)}
                      className={`flex h-11 items-center justify-center gap-1.5 rounded-lg border text-xs font-semibold transition-colors ${
                        active
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Payment Inputs */}
            <form onSubmit={handleConfirmPurchase} className="mt-4 space-y-3.5">
              {method === 'card' && (
                <>
                  <div>
                    <label htmlFor="cc-num" className="block text-xs font-medium text-slate-700">
                      Card number
                    </label>
                    <input
                      id="cc-num"
                      type="text"
                      required
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="cc-exp" className="block text-xs font-medium text-slate-700">
                        Expiry date
                      </label>
                      <input
                        id="cc-exp"
                        type="text"
                        required
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="cc-cvc" className="block text-xs font-medium text-slate-700">
                        CVC
                      </label>
                      <input
                        id="cc-cvc"
                        type="text"
                        required
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              {method === 'upi' && (
                <div>
                  <label htmlFor="upi-id" className="block text-xs font-medium text-slate-700">
                    UPI ID / Virtual Payment Address
                  </label>
                  <input
                    id="upi-id"
                    type="text"
                    required
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="name@bank"
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
              )}

              {method === 'wallet' && (
                <div>
                  <label htmlFor="wallet-select" className="block text-xs font-medium text-slate-700">
                    Select digital wallet
                  </label>
                  <select
                    id="wallet-select"
                    value={walletProvider}
                    onChange={(e) => setWalletProvider(e.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  >
                    <option>Apple Pay</option>
                    <option>Google Pay</option>
                    <option>PayPal Express</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>
                  Complete Payment · ${finalTotal}
                  {checkoutTarget.type === 'pro' ? '/mo' : ''}
                </span>
              </button>

              <p className="text-center text-[11px] text-slate-500">
                Simulated checkout · 30-day money-back guarantee · Instant enrollment
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

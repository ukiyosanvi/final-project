import { CreditCard, Landmark, ShieldCheck, Smartphone, Wallet } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';
import { formatCurrency } from '../utils/formatters';

const paymentMethods = [
  { id: 'card', label: 'Credit / Debit Card', hint: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { id: 'upi', label: 'UPI', hint: 'Pay instantly with any UPI app', icon: Smartphone },
  { id: 'netbanking', label: 'Net Banking', hint: 'All major Indian banks supported', icon: Landmark },
  { id: 'wallet', label: 'Wallet', hint: 'Use wallet balance or gift card', icon: Wallet },
];

export default function CheckoutPage() {
  const { cartItems, cartTotal, placeBooking } = useGlobal();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderComplete, setOrderComplete] = useState(null);
  const [errors, setErrors] = useState({});
  const [formValues, setFormValues] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    cardNumber: '',
    cardName: '',
    expiry: '',
    cvv: '',
    upiId: '',
  });

  const charges = useMemo(() => {
    const convenienceFee = cartItems.length ? 349 : 0;
    const insuranceCover = cartItems.length ? 199 : 0;
    return {
      convenienceFee,
      insuranceCover,
      total: cartTotal + convenienceFee + insuranceCover,
    };
  }, [cartItems.length, cartTotal]);

  if (!cartItems.length && !orderComplete) {
    return <Navigate to="/" replace />;
  }

  function updateValue(name, value) {
    setFormValues((prev) => ({
      ...prev,
      [name]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));
  }

  function validate() {
    const nextErrors = {};
    const requiredFields = ['fullName', 'email', 'phone', 'address', 'city', 'state', 'pincode'];

    requiredFields.forEach((field) => {
      if (!String(formValues[field] || '').trim()) {
        nextErrors[field] = 'This field is required';
      }
    });

    if (paymentMethod === 'card') {
      ['cardNumber', 'cardName', 'expiry', 'cvv'].forEach((field) => {
        if (!String(formValues[field] || '').trim()) {
          nextErrors[field] = 'Required for card payment';
        }
      });
    }

    if (paymentMethod === 'upi' && !String(formValues.upiId || '').trim()) {
      nextErrors.upiId = 'Enter your UPI ID';
    }

    setErrors(nextErrors);
    return !Object.keys(nextErrors).length;
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!validate()) return;

    const booking = placeBooking({
      customer: {
        fullName: formValues.fullName,
        email: formValues.email,
        phone: formValues.phone,
      },
      paymentMethod,
      amountPaid: charges.total,
      billingAddress: {
        address: formValues.address,
        city: formValues.city,
        state: formValues.state,
        pincode: formValues.pincode,
      },
    });

    setOrderComplete(booking);
  }

  return (
    <main className="min-h-screen bg-[#edf2f7] py-8">
      <div className="page-shell">
        {orderComplete ? (
          <section className="mx-auto max-w-3xl rounded-[32px] bg-white p-8 text-center shadow-card md:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <ShieldCheck size={30} />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.26em] text-emerald-600">Payment Successful</p>
            <h1 className="mt-3 text-4xl font-extrabold text-ink">Booking confirmed</h1>
            <p className="mt-4 text-base leading-7 text-slate-500">
              Your order reference is <strong className="text-ink">{orderComplete.bookingId}</strong>. A confirmation has been prepared for {orderComplete.customer.fullName}.
            </p>
            <div className="mt-8 rounded-[24px] bg-slate-50 p-6 text-left">
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>Items booked</span>
                <span>{orderComplete.items.length}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                <span>Paid via</span>
                <span className="font-semibold capitalize text-ink">{orderComplete.paymentMethod}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-lg font-extrabold text-ink">
                <span>Total paid</span>
                <span>{formatCurrency(orderComplete.amountPaid)}</span>
              </div>
            </div>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/" className="rounded-pill bg-brand-pill px-8 py-3 text-sm font-extrabold uppercase tracking-[0.16em] text-white shadow-lg">
                Continue Exploring
              </Link>
              <Link to="/flights" className="rounded-pill border border-slate-200 px-8 py-3 text-sm font-bold uppercase tracking-[0.16em] text-slate-600">
                Book Another Trip
              </Link>
            </div>
          </section>
        ) : (
          <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
            <form id="checkout-form" onSubmit={handleSubmit} className="space-y-6">
              <section className="rounded-[28px] bg-white p-6 shadow-card md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-500">Checkout</p>
                <h1 className="mt-2 text-4xl font-extrabold text-ink">Complete your payment</h1>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500">
                  Review your selected travel options, enter billing details, and confirm payment securely from one place.
                </p>
              </section>

              <section className="rounded-[28px] bg-white p-6 shadow-card md:p-8">
                <h2 className="text-2xl font-extrabold text-ink">Traveller & Billing Details</h2>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {[
                    ['fullName', 'Full name'],
                    ['email', 'Email address'],
                    ['phone', 'Phone number'],
                    ['pincode', 'Pincode'],
                    ['city', 'City'],
                    ['state', 'State'],
                  ].map(([field, label]) => (
                    <label key={field} className="block">
                      <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{label}</span>
                      <input
                        value={formValues[field]}
                        onChange={(event) => updateValue(field, event.target.value)}
                        className="w-full rounded-[18px] border border-slate-200 px-4 py-3 text-sm font-semibold text-ink outline-none transition focus:border-brand-500"
                      />
                      {errors[field] ? <span className="mt-2 block text-xs font-semibold text-rose-500">{errors[field]}</span> : null}
                    </label>
                  ))}
                  <label className="block md:col-span-2">
                    <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Address</span>
                    <textarea
                      value={formValues.address}
                      onChange={(event) => updateValue('address', event.target.value)}
                      rows={3}
                      className="w-full rounded-[18px] border border-slate-200 px-4 py-3 text-sm font-semibold text-ink outline-none transition focus:border-brand-500"
                    />
                    {errors.address ? <span className="mt-2 block text-xs font-semibold text-rose-500">{errors.address}</span> : null}
                  </label>
                </div>
              </section>

              <section className="rounded-[28px] bg-white p-6 shadow-card md:p-8">
                <h2 className="text-2xl font-extrabold text-ink">Payment Method</h2>
                <div className="mt-6 grid gap-3">
                  {paymentMethods.map((method) => {
                    const Icon = method.icon;
                    const active = paymentMethod === method.id;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        className={`flex items-center justify-between rounded-[22px] border p-4 text-left transition ${
                          active ? 'border-brand-500 bg-blue-50' : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`rounded-[16px] p-3 ${active ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-500'}`}>
                            <Icon size={20} />
                          </div>
                          <div>
                            <p className="text-sm font-extrabold text-ink">{method.label}</p>
                            <p className="text-sm text-slate-500">{method.hint}</p>
                          </div>
                        </div>
                        <div className={`h-4 w-4 rounded-full border-2 ${active ? 'border-brand-500 bg-brand-500' : 'border-slate-300'}`} />
                      </button>
                    );
                  })}
                </div>

                {paymentMethod === 'card' ? (
                  <div className="mt-6 grid gap-4 md:grid-cols-2">
                    {[
                      ['cardNumber', 'Card number'],
                      ['cardName', 'Name on card'],
                      ['expiry', 'Expiry (MM/YY)'],
                      ['cvv', 'CVV'],
                    ].map(([field, label]) => (
                      <label key={field} className="block">
                        <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{label}</span>
                        <input
                          value={formValues[field]}
                          onChange={(event) => updateValue(field, event.target.value)}
                          className="w-full rounded-[18px] border border-slate-200 px-4 py-3 text-sm font-semibold text-ink outline-none transition focus:border-brand-500"
                        />
                        {errors[field] ? <span className="mt-2 block text-xs font-semibold text-rose-500">{errors[field]}</span> : null}
                      </label>
                    ))}
                  </div>
                ) : null}

                {paymentMethod === 'upi' ? (
                  <label className="mt-6 block">
                    <span className="mb-2 block text-xs font-bold uppercase tracking-[0.18em] text-slate-400">UPI ID</span>
                    <input
                      value={formValues.upiId}
                      onChange={(event) => updateValue('upiId', event.target.value)}
                      className="w-full rounded-[18px] border border-slate-200 px-4 py-3 text-sm font-semibold text-ink outline-none transition focus:border-brand-500"
                      placeholder="name@bank"
                    />
                    {errors.upiId ? <span className="mt-2 block text-xs font-semibold text-rose-500">{errors.upiId}</span> : null}
                  </label>
                ) : null}

                {paymentMethod === 'netbanking' ? (
                  <div className="mt-6 rounded-[22px] bg-slate-50 p-4 text-sm text-slate-500">
                    Your selected bank will be confirmed on the next secure step before payment is processed.
                  </div>
                ) : null}

                {paymentMethod === 'wallet' ? (
                  <div className="mt-6 rounded-[22px] bg-slate-50 p-4 text-sm text-slate-500">
                    Wallet balance, promo credits, or gift cards can be applied after you review the total on the right.
                  </div>
                ) : null}
              </section>
            </form>

            <aside className="space-y-6">
              <section className="rounded-[28px] bg-white p-6 shadow-card md:p-8">
                <h2 className="text-2xl font-extrabold text-ink">Order Summary</h2>
                <div className="mt-6 space-y-3">
                  {cartItems.map((item) => (
                    <article key={item.cartItemId} className="rounded-[20px] bg-slate-50 p-4">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500">{item.moduleLabel}</p>
                      <h3 className="mt-1 text-base font-extrabold text-ink">{item.title}</h3>
                      <p className="mt-1 text-sm text-slate-500">{item.optionLabel}</p>
                      <div className="mt-3 flex items-center justify-between text-sm font-semibold text-slate-500">
                        <span>Qty {item.quantity}</span>
                        <span>{formatCurrency(Number(item.price || 0) * Number(item.quantity || 1))}</span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="rounded-[28px] bg-[#071b33] p-6 text-white shadow-card md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-white/60">Price Details</p>
                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Items total</span>
                    <span>{formatCurrency(cartTotal)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Convenience fee</span>
                    <span>{formatCurrency(charges.convenienceFee)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/70">Protection cover</span>
                    <span>{formatCurrency(charges.insuranceCover)}</span>
                  </div>
                  <div className="border-t border-white/10 pt-4 text-lg font-extrabold">
                    <div className="flex items-center justify-between">
                      <span>Total payable</span>
                      <span>{formatCurrency(charges.total)}</span>
                    </div>
                  </div>
                </div>

                <button type="submit" form="checkout-form" className="mt-6 w-full rounded-pill bg-white px-5 py-3 text-sm font-extrabold uppercase tracking-[0.16em] text-[#071b33]">
                  Pay {formatCurrency(charges.total)}
                </button>

                <p className="mt-4 text-xs leading-6 text-white/60">
                  Your payment is protected with secure checkout and booking confirmation is generated instantly after success.
                </p>
              </section>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}

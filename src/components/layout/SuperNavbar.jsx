import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Briefcase,
  CircleUserRound,
  Globe2,
  Heart,
  Percent,
  ShoppingCart,
  Trash2,
  X,
} from 'lucide-react';
import { useGlobal } from '../../context/GlobalContext';
import { formatCurrency } from '../../utils/formatters';
import { getModuleConfig, moduleOrder } from '../../utils/moduleConfigs';
import CategoryTabs from './CategoryTabs';
import LoginModal from './LoginModal';
import Logo from '../common/Logo';

function CartPanel({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { cartItems, cartCount, cartTotal, removeFromCart, clearCart } = useGlobal();

  if (!isOpen) return null;

  return (
    <div className="absolute right-0 top-[calc(100%+14px)] z-50 w-[min(92vw,420px)] rounded-[24px] border border-slate-200 bg-white p-5 text-slate-800 shadow-2xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-400">Cart</p>
          <h3 className="mt-1 text-2xl font-extrabold text-ink">{cartCount} item{cartCount === 1 ? '' : 's'}</h3>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-50"
          aria-label="Close cart"
        >
          <X size={16} />
        </button>
      </div>

      {cartItems.length ? (
        <>
          <div className="mt-5 max-h-[360px] space-y-3 overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <article key={item.cartItemId} className="rounded-[20px] border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-500">{item.moduleLabel}</p>
                    <h4 className="mt-1 text-base font-extrabold text-ink">{item.title}</h4>
                    <p className="mt-1 text-sm text-slate-500">{item.optionLabel}</p>
                    {item.subtitle ? <p className="mt-1 text-xs text-slate-400">{item.subtitle}</p> : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(item.cartItemId)}
                    className="rounded-full border border-slate-200 p-2 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                    aria-label={`Remove ${item.title}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="rounded-pill bg-white px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                    Qty {item.quantity}
                  </span>
                  <strong className="text-lg font-extrabold text-ink">
                    {formatCurrency(Number(item.price || 0) * Number(item.quantity || 1))}
                  </strong>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 rounded-[20px] bg-[#0a223f] p-4 text-white">
            <div className="flex items-center justify-between text-sm text-white/70">
              <span>Subtotal</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-base font-extrabold">
              <span>Total payable</span>
              <span>{formatCurrency(cartTotal)}</span>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button
              type="button"
              onClick={clearCart}
              className="flex-1 rounded-pill border border-slate-200 px-4 py-3 text-sm font-bold uppercase tracking-[0.16em] text-slate-600 transition hover:bg-slate-50"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/checkout');
              }}
              className="flex-1 rounded-pill bg-brand-pill px-4 py-3 text-sm font-extrabold uppercase tracking-[0.16em] text-white shadow-lg"
            >
              Checkout
            </button>
          </div>
        </>
      ) : (
        <div className="mt-5 rounded-[20px] border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
          <p className="text-base font-bold text-ink">Your cart is empty</p>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Add flights, hotels, insurance plans, cruise packages, or forex products and they will show up here.
          </p>
        </div>
      )}
    </div>
  );
}

export default function SuperNavbar() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { cartCount, bookings } = useGlobal();
  const isLoggedIn = localStorage.getItem('userLoggedIn') === 'true';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setCartOpen(false);
  }, [location.pathname]);

  const tripSummary = useMemo(() => {
    if (!bookings.length) return 'Manage bookings';
    return `${bookings.length} confirmed booking${bookings.length === 1 ? '' : 's'}`;
  }, [bookings.length]);

  const currentModuleSlug = useMemo(() => {
    const firstSegment = location.pathname.split('/').filter(Boolean)[0];
    return moduleOrder.includes(firstSegment) ? firstSegment : null;
  }, [location.pathname]);

  const currentModule = currentModuleSlug ? getModuleConfig(currentModuleSlug) : null;

  const searchHighlights = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const entries = Object.fromEntries(params.entries());

    if (currentModuleSlug === 'flights') {
      return [entries.from, entries.to, entries.departDate].filter(Boolean);
    }
    if (currentModuleSlug === 'hotels' || currentModuleSlug === 'homestays') {
      return [entries.destination, entries.checkIn, entries.checkOut].filter(Boolean);
    }
    if (currentModuleSlug === 'cabs') {
      return [entries.cabMode, entries.pickup || entries.pickupLocation, entries.drop || entries.dropLocation || entries.rentalPackage].filter(Boolean);
    }
    if (currentModuleSlug === 'packages') {
      return [entries.fromCity, entries.toCity, entries.travelDate].filter(Boolean);
    }
    if (currentModuleSlug === 'visa' || currentModuleSlug === 'attractions') {
      return [entries.destination, entries.travelDate || entries.departureDate].filter(Boolean);
    }
    return Object.values(entries).filter(Boolean).slice(0, 3);
  }, [currentModuleSlug, location.search]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
          scrolled ? 'bg-white text-slate-800 shadow-md' : 'bg-[#000000] text-white'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between px-4 py-2.5 relative">
          <Link to="/" className="flex shrink-0 items-center gap-3">
            <Logo className="h-10 object-contain drop-shadow-sm" textColor={scrolled ? '#0F172A' : '#FFFFFF'} />
          </Link>

          {scrolled ? (
            <div className="mx-4 hidden flex-1 justify-center overflow-hidden xl:flex">
              <div className="w-full max-w-[850px] overflow-x-auto scrollbar-none">
                <CategoryTabs className="!rounded-[26px] !border !border-slate-200 !bg-slate-50 !px-4 !shadow-none scale-90 origin-center" />
              </div>
            </div>
          ) : (
            <div className="hidden flex-1 xl:block" />
          )}

          <div className="flex shrink-0 items-center gap-3 text-xs font-semibold xl:gap-5">
            {!scrolled ? (
              <>
                <div className="hidden cursor-pointer items-center gap-2 rounded border border-dashed border-white/40 px-2 py-1 transition hover:bg-white/10 lg:flex">
                  <Percent size={14} className="text-yellow-400" />
                  <div className="flex flex-col leading-tight">
                    <span className="text-white/80">List Your Property</span>
                    <span className="text-white">Start earning</span>
                  </div>
                </div>
                <div className="hidden cursor-pointer items-center gap-2 rounded border border-dashed border-white/40 px-2 py-1 transition hover:bg-white/10 lg:flex">
                  <div className="rounded-sm bg-gradient-to-r from-red-500 to-pink-500 px-1 text-[10px] font-bold text-white">myBiz</div>
                  <div className="flex flex-col leading-tight">
                    <span className="text-white/80">Introducing myBiz</span>
                    <span className="text-white">Business Travel Solution</span>
                  </div>
                </div>
              </>
            ) : null}

            <button
              type="button"
              onClick={() => !isLoggedIn && setModalOpen(true)}
              className="hidden items-center gap-2 transition group md:flex"
            >
              <Heart size={16} className="fill-pink-500 text-pink-500" />
              <div className="flex flex-col text-left leading-tight">
                <span className={`font-bold group-hover:text-blue-500 ${scrolled ? 'text-slate-800' : 'text-white'}`}>Wishlist</span>
                <span className={scrolled ? 'font-normal text-slate-500' : 'text-white/80'}>Save favourites</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => !isLoggedIn && setModalOpen(true)}
              className="hidden items-center gap-2 transition group md:flex"
            >
              <div className={`rounded-full p-1 ${scrolled ? 'bg-slate-100 text-slate-500' : 'bg-white/10 text-white'}`}>
                <Briefcase size={14} />
              </div>
              <div className="flex flex-col text-left leading-tight">
                <span className={`font-bold group-hover:text-blue-500 ${scrolled ? 'text-slate-800' : 'text-white'}`}>My Trips</span>
                <span className={scrolled ? 'font-normal text-slate-500' : 'text-white/80'}>{tripSummary}</span>
              </div>
            </button>

            <div className={`relative ${scrolled ? 'hidden lg:block' : ''}`}>
              <button
                type="button"
                onClick={() => setCartOpen((prev) => !prev)}
                className={`flex items-center gap-2 rounded-pill border px-4 py-2 font-bold transition ${
                  scrolled
                    ? 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    : 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <div className="relative">
                  <ShoppingCart size={16} />
                  {cartCount ? (
                    <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-extrabold text-white">
                      {cartCount}
                    </span>
                  ) : null}
                </div>
                <span className="hidden sm:inline">Cart</span>
              </button>
              <CartPanel isOpen={cartOpen} onClose={() => setCartOpen(false)} />
            </div>

            {isLoggedIn ? (
              <div className="flex cursor-pointer items-center gap-2 rounded px-4 py-2 font-bold transition">
                <div className={`rounded-full border p-1 ${scrolled ? 'border-slate-300 text-slate-700' : 'border-white/50 text-white'}`}>
                  <CircleUserRound size={16} />
                </div>
                <div className={`flex flex-col leading-tight ${scrolled ? 'text-slate-800' : 'text-white'}`}>
                  <span>Hi, User</span>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className={`flex items-center gap-2 rounded px-4 py-2 font-bold shadow transition hover:scale-[1.02] ${
                  scrolled ? 'rounded-md bg-[#008cff] text-white' : 'bg-gradient-to-r from-blue-600 to-blue-500 text-white'
                }`}
              >
                <div className="rounded-full bg-white/20 p-0.5">
                  <CircleUserRound size={16} />
                </div>
                <span className="hidden sm:inline">Login or Create Account</span>
              </button>
            )}

            <div
              className={`hidden cursor-pointer flex-col items-start rounded px-2 py-1 transition md:flex ${
                scrolled ? 'text-slate-800' : 'text-white hover:bg-white/10'
              }`}
            >
              <div className="text-[10px] text-slate-500">{scrolled ? 'Country' : ''}</div>
              <div className="flex items-center gap-1">
                <img src="https://flagcdn.com/w20/in.png" alt="India" className="h-3 w-4" />
                <span className="font-bold">{scrolled ? 'India' : 'INR | Eng'}</span>
                <Globe2 size={10} className="ml-0.5 opacity-50" />
              </div>
            </div>
          </div>
        </div>
        {scrolled && currentModule ? (
          <div className="border-t border-slate-100 bg-white/95">
            <div className="mx-auto flex w-full max-w-[1280px] flex-wrap items-center gap-2 px-4 py-2 text-xs">
              <span className="rounded-pill bg-blue-50 px-3 py-1 font-extrabold uppercase tracking-[0.16em] text-brand-600">
                {currentModule.title}
              </span>
              {searchHighlights.length ? (
                searchHighlights.map((item) => (
                  <span key={item} className="rounded-pill bg-slate-100 px-3 py-1 font-semibold text-slate-600">
                    {item}
                  </span>
                ))
              ) : (
                <span className="rounded-pill bg-slate-100 px-3 py-1 font-semibold text-slate-600">
                  {currentModule.eyebrow}
                </span>
              )}
            </div>
          </div>
        ) : null}
      </header>
      <LoginModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}

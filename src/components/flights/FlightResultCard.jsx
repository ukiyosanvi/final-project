import { Plane } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useGlobal } from '../../context/GlobalContext';
import { formatCurrency } from '../../utils/formatters';

export default function FlightResultCard({ flight }) {
  const { addToCart } = useGlobal();
  const [selectedFare, setSelectedFare] = useState('saver');

  const airline = flight.airline || 'IndiGo';
  const logo = flight.airlineLogo || 'https://picsum.photos/seed/indigo/50/50';
  const depTime = flight.departureTime || '06:00';
  const arrTime = flight.arrivalTime || '08:30';
  const duration = flight.duration || '2h 30m';
  const stops = flight.stops || 'Non-stop';
  const basePrice = Number(flight.price || 4500);

  const fareOptions = useMemo(
    () => [
      { id: 'saver', label: 'Saver', price: basePrice, perks: 'Cabin bag' },
      { id: 'flex', label: 'Flex', price: basePrice + 1350, perks: 'Meals + seat choice' },
      { id: 'prime', label: 'Prime', price: basePrice + 2490, perks: 'Refundable + priority' },
    ],
    [basePrice],
  );

  const activeFare = fareOptions.find((fare) => fare.id === selectedFare) || fareOptions[0];

  function handleAddToCart() {
    addToCart({
      cartKey: `flights-${flight.id}-${activeFare.id}`,
      moduleSlug: 'flights',
      moduleLabel: 'Flights',
      title: `${flight.origin || 'DEL'} to ${flight.destination || 'BLR'}`,
      subtitle: `${airline} ${flight.flightNumber || '6E-412'}`,
      optionLabel: `${activeFare.label} Fare`,
      price: activeFare.price,
      meta: [depTime, arrTime, duration, stops],
    });
  }

  return (
    <article className="card-panel overflow-hidden border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-card">
      <div className="grid items-center gap-5 md:grid-cols-[200px_1fr_auto]">
        <div className="flex items-center gap-4">
          <img src={logo} alt={airline} className="h-10 w-10 rounded-md bg-slate-50 object-cover" />
          <div>
            <h3 className="font-extrabold text-ink">{airline}</h3>
            <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">{flight.flightNumber || '6E-412'}</p>
          </div>
        </div>

        <div>
          <div className="mx-auto flex w-full max-w-lg items-center justify-between px-4 text-center">
            <div>
              <p className="text-2xl font-extrabold text-ink">{depTime}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-500">{flight.origin || 'DEL'}</p>
            </div>

            <div className="flex flex-1 flex-col items-center px-4">
              <p className="mb-1 text-xs font-bold text-slate-500">{duration}</p>
              <div className="flex w-full items-center gap-2 text-slate-300">
                <div className="h-[2px] flex-1 bg-slate-200" />
                <Plane size={14} className="fill-brand-500 text-brand-500" />
                <div className="h-[2px] flex-1 bg-slate-200" />
              </div>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">{stops}</p>
            </div>

            <div>
              <p className="text-2xl font-extrabold text-ink">{arrTime}</p>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-slate-500">{flight.destination || 'BLR'}</p>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {fareOptions.map((fare) => (
              <button
                key={fare.id}
                type="button"
                onClick={() => setSelectedFare(fare.id)}
                className={`rounded-pill border px-4 py-2 text-sm font-bold transition ${
                  fare.id === activeFare.id
                    ? 'border-brand-500 bg-blue-50 text-brand-600'
                    : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                }`}
              >
                {fare.label} · {formatCurrency(fare.price)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start justify-between border-t border-slate-100 pt-4 md:items-end md:border-l md:border-t-0 md:pl-5 md:pt-0">
          <p className="text-2xl font-extrabold text-ink">{formatCurrency(activeFare.price)}</p>
          <p className="mb-2 text-xs font-semibold text-slate-500">{activeFare.perks}</p>
          <button
            type="button"
            onClick={handleAddToCart}
            className="w-full rounded-pill bg-brand-pill px-8 py-3 text-sm font-extrabold uppercase tracking-wide text-white shadow-md transition hover:scale-[1.02] md:w-auto"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

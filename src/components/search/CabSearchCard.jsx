import { ArrowRightLeft, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { buildQueryString } from '../../utils/formatters';
import Button from '../common/Button';
import SearchAutocompleteField from './SearchAutocompleteField';

const cabModes = [
  { id: 'oneway', label: 'Outstation One-Way' },
  { id: 'roundtrip', label: 'Outstation Round-Trip' },
  { id: 'airport', label: 'Airport Transfers' },
  { id: 'hourly', label: 'Hourly Rentals' },
];

const initialState = {
  oneway: {
    pickup: 'Mumbai',
    drop: 'Pune',
    pickupDate: '',
    returnDate: '',
    pickupTime: '10:00 AM',
  },
  roundtrip: {
    pickup: 'Mumbai',
    drop: 'Pune',
    pickupDate: '',
    returnDate: '',
    pickupTime: '03:00 PM',
    dropTime: '09:45 PM',
  },
  airport: {
    pickupLocation: 'Pick up Location',
    dropLocation: 'Drop Location',
    pickupDate: '',
    pickupTime: '10:00 AM',
  },
  hourly: {
    pickupLocation: 'Bangalore',
    pickupDate: '',
    pickupTime: '10:00 AM',
    rentalPackage: '1 hrs 10 kms',
  },
};

const timeOptions = ['08:00 AM', '10:00 AM', '12:00 PM', '03:00 PM', '06:00 PM', '09:45 PM'];
const hourlyPackages = ['1 hrs 10 kms', '2 hrs 20 kms', '4 hrs 40 kms', '8 hrs 80 kms'];

function DateField({ label, value, onChange, min }) {
  return (
    <div className="relative flex-[0.8] cursor-pointer rounded-lg px-4 py-3 transition-colors hover:bg-blue-50/50">
      <label className="mb-1 flex items-center gap-1 text-sm font-semibold text-slate-500">
        {label} <span className="text-blue-500">∨</span>
      </label>
      <div className={`w-full truncate ${value ? 'text-3xl font-black text-ink' : 'text-xl font-bold text-slate-400'}`}>
        {value ? new Date(value).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).replace(/ /g, " '") : 'Select Date'}
      </div>
      <input
        type="date"
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        value={value}
        min={min}
        onClick={(event) => {
          try {
            event.target.showPicker();
          } catch {
            // no-op
          }
        }}
        onChange={(event) => onChange(event.target.value)}
      />
      <div className="mt-1 truncate text-xs text-slate-400">
        {value ? new Date(value).toLocaleDateString('en-US', { weekday: 'long' }) : 'Choose your ride day'}
      </div>
    </div>
  );
}

function SelectField({ label, value, options, onChange, helper }) {
  return (
    <div className="relative flex-[0.8] cursor-pointer rounded-lg px-4 py-3 transition-colors hover:bg-blue-50/50">
      <label className="mb-1 flex items-center gap-1 text-sm font-semibold text-slate-500">
        {label} <span className="text-blue-500">∨</span>
      </label>
      <div className="w-full truncate text-3xl font-black text-ink">{value}</div>
      {helper ? <div className="mt-1 truncate text-xs italic text-slate-400">{helper}</div> : null}
      <select
        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function CabSearchCard({ config }) {
  const navigate = useNavigate();
  const [cabMode, setCabMode] = useState('oneway');
  const [formState, setFormState] = useState(initialState);

  const current = formState[cabMode];
  const today = new Date().toISOString().split('T')[0];

  const canSearch = useMemo(() => {
    if (cabMode === 'oneway') return current.pickup && current.drop && current.pickupDate;
    if (cabMode === 'roundtrip') return current.pickup && current.drop && current.pickupDate && current.returnDate;
    if (cabMode === 'airport') return current.pickupLocation && current.dropLocation && current.pickupDate;
    return current.pickupLocation && current.pickupDate && current.rentalPackage;
  }, [cabMode, current]);

  function updateModeValues(field, value) {
    setFormState((prev) => ({
      ...prev,
      [cabMode]: {
        ...prev[cabMode],
        [field]: value,
      },
    }));
  }

  function handleSwap() {
    if (!('pickup' in current) || !('drop' in current)) return;
    updateModeValues('pickup', current.drop);
    updateModeValues('drop', current.pickup);
  }

  function handleSubmit(event) {
    event.preventDefault();
    navigate(`/${config.slug}/results?${buildQueryString({ cabMode, ...current })}`);
  }

  return (
    <form onSubmit={handleSubmit} className="px-2 pb-6 pt-2">
      <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-slate-200 pb-4">
        {cabModes.map((mode) => (
          <label key={mode.id} className={`flex cursor-pointer items-center gap-2 rounded-full px-2 py-1 ${cabMode === mode.id ? 'bg-blue-50' : ''}`}>
            <input
              type="radio"
              name="cabMode"
              value={mode.id}
              checked={cabMode === mode.id}
              onChange={() => setCabMode(mode.id)}
              className="h-4 w-4 accent-blue-500"
            />
            <span className="text-sm font-bold text-ink">{mode.label}</span>
            {mode.id === 'hourly' && <span className="rounded bg-pink-500 px-2 py-0.5 text-xs font-bold text-white">new</span>}
          </label>
        ))}
        <div className="ml-auto text-sm font-semibold text-slate-700">
          <span className="font-bold text-slate-500">Online Cab Booking</span>
        </div>
      </div>

      <div className="flex flex-col items-stretch divide-y divide-slate-200 rounded-[10px] border border-slate-200 md:flex-row md:divide-x md:divide-y-0">
        {cabMode === 'oneway' || cabMode === 'roundtrip' ? (
          <>
            <div className="relative flex-[1.2]">
              <SearchAutocompleteField label="From" name="pickup" value={current.pickup} placeholder="Pickup city" onChange={updateModeValues} />
              <button
                type="button"
                onClick={handleSwap}
                className="absolute -right-6 top-[32px] z-10 hidden h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-blue-500 shadow-sm transition hover:bg-slate-50 lg:flex"
                aria-label="Swap locations"
              >
                <ArrowRightLeft size={16} />
              </button>
            </div>
            <div className="flex-[1.2]">
              <SearchAutocompleteField label="To" name="drop" value={current.drop} placeholder="Drop city" onChange={updateModeValues} />
            </div>
            <DateField label="Departure" value={current.pickupDate} onChange={(value) => updateModeValues('pickupDate', value)} min={today} />
            {cabMode === 'roundtrip' ? (
              <DateField
                label="Return"
                value={current.returnDate}
                onChange={(value) => updateModeValues('returnDate', value)}
                min={current.pickupDate || today}
              />
            ) : (
              <div className="flex-[0.8] rounded-lg px-4 py-3">
                <label className="mb-1 flex items-center gap-1 text-sm font-semibold text-slate-500">
                  Return <span className="text-blue-500">∨</span>
                </label>
                <div className="mt-1 text-sm font-bold text-slate-400">Tap to add a return date for bigger discounts</div>
              </div>
            )}
            <SelectField label="Pickup-Time" value={current.pickupTime} options={timeOptions} onChange={(value) => updateModeValues('pickupTime', value)} />
            {cabMode === 'roundtrip' ? (
              <SelectField label="Drop Time" value={current.dropTime} options={timeOptions} onChange={(value) => updateModeValues('dropTime', value)} />
            ) : null}
          </>
        ) : null}

        {cabMode === 'airport' ? (
          <>
            <div className="flex-[1.2]">
              <SearchAutocompleteField label="FROM" name="pickupLocation" value={current.pickupLocation} placeholder="Pick up Location" onChange={updateModeValues} />
            </div>
            <div className="flex-[1.2]">
              <SearchAutocompleteField label="TO" name="dropLocation" value={current.dropLocation} placeholder="Drop Location" onChange={updateModeValues} />
            </div>
            <DateField label="Departure" value={current.pickupDate} onChange={(value) => updateModeValues('pickupDate', value)} min={today} />
            <SelectField
              label="Pickup-Time"
              value={current.pickupTime}
              options={timeOptions}
              onChange={(value) => updateModeValues('pickupTime', value)}
              helper="pick up time as per journey city timezone"
            />
          </>
        ) : null}

        {cabMode === 'hourly' ? (
          <>
            <div className="flex-[1.2]">
              <SearchAutocompleteField label="Pickup Location" name="pickupLocation" value={current.pickupLocation} placeholder="Pickup location" onChange={updateModeValues} />
            </div>
            <DateField label="Pickup Date" value={current.pickupDate} onChange={(value) => updateModeValues('pickupDate', value)} min={today} />
            <SelectField label="Pickup-Time" value={current.pickupTime} options={timeOptions} onChange={(value) => updateModeValues('pickupTime', value)} />
            <SelectField label="Select Package" value={current.rentalPackage} options={hourlyPackages} onChange={(value) => updateModeValues('rentalPackage', value)} />
          </>
        ) : null}
      </div>

      {(cabMode === 'oneway' || cabMode === 'roundtrip') ? (
        <div className="mt-6 flex items-center gap-2 text-blue-600">
          <Plus size={18} />
          <span className="text-sm font-extrabold">Add Stops</span>
          <span className="rounded bg-pink-500 px-2 py-0.5 text-xs font-bold text-white">new</span>
        </div>
      ) : null}

      <div className="absolute -bottom-6 left-1/2 mt-8 flex -translate-x-1/2 justify-center">
        <Button
          type="submit"
          disabled={!canSearch}
          className="min-w-[220px] rounded-full bg-[#008cff] px-10 py-4 text-xl font-extrabold text-white shadow-xl"
        >
          SEARCH
        </Button>
      </div>
    </form>
  );
}

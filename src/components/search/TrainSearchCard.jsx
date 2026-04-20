// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { buildQueryString } from '../../utils/formatters';
// import Button from '../common/Button';
// import SearchAutocompleteField from './SearchAutocompleteField';

// export default function TrainSearchCard({ config }) {
//   const [formValues, setFormValues] = useState({
//     from: 'New Delhi',
//     to: 'Kanpur',
//     departDate: '',
//     classType: 'ALL',
//   });
//   const navigate = useNavigate();

//   function handleChange(name, value) {
//     setFormValues(prev => ({ ...prev, [name]: value }));
//   }

//   function handleSubmit(event) {
//     event.preventDefault();
//     navigate(`/${config.slug}/results?${buildQueryString(formValues)}`);
//   }

//   return (
//     <form onSubmit={handleSubmit} className="px-2 pb-6 pt-2">
//       {/* Radio Selector */}
//       <div className="flex items-center justify-between mb-6 border-b border-slate-200 pb-4">
//         <div className="flex items-center gap-6">
//           <label className="flex items-center gap-2 cursor-pointer">
//             <input type="radio" name="trainType" value="book" defaultChecked className="w-4 h-4 text-blue-500 accent-blue-500" />
//             <span className="text-sm font-bold text-ink">Book Train Tickets</span>
//           </label>
//           <label className="flex items-center gap-2 cursor-pointer text-slate-500">
//             <input type="radio" name="trainType" value="pnr" className="w-4 h-4 text-slate-300 accent-slate-300" />
//             <span className="text-sm font-bold">Check PNR Status</span>
//           </label>
//           <label className="flex items-center gap-2 cursor-pointer text-slate-500">
//             <input type="radio" name="trainType" value="status" className="w-4 h-4 text-slate-300 accent-slate-300" />
//             <span className="text-sm font-bold">Live Train Status</span>
//           </label>
//         </div>
//         <div className="text-sm font-semibold text-slate-500">
//           <span className="font-bold">Train Ticket Booking</span>
//           <div className="text-xs text-slate-400">IRCTC Authorized e-ticketing</div>
//         </div>
//       </div>

//       <div className="flex flex-col md:flex-row items-stretch border border-slate-200 rounded-[10px] divide-y md:divide-y-0 md:divide-x divide-slate-200">
//         <div className="flex-1 relative">
//           <SearchAutocompleteField
//             label="From"
//             name="from"
//             value={formValues.from}
//             placeholder="Origin Station"
//             onChange={handleChange}
//           />
//         </div>
//         <div className="flex-1 relative">
//           <SearchAutocompleteField
//             label="To"
//             name="to"
//             value={formValues.to}
//             placeholder="Destination Station"
//             onChange={handleChange}
//           />
//         </div>
//         <div className="flex-[0.8] relative flex flex-col justify-center px-4 py-3 hover:bg-blue-50/50 transition-colors cursor-pointer rounded-lg group">
//           <label className="mb-1 text-sm font-semibold text-slate-500 flex items-center gap-1 cursor-pointer">
//             Travel Date <span className="text-blue-500">∨</span>
//           </label>
//           <div className={`w-full truncate ${formValues.departDate ? 'text-3xl font-black text-ink' : 'text-xl font-bold text-slate-400'}`}>
//              {formValues.departDate ? new Date(formValues.departDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).replace(/ /g, " '") : 'Select Date'}
//           </div>
//           <input 
//             type="date" 
//             className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
//             value={formValues.departDate}
//             min={new Date().toISOString().split('T')[0]}
//             onClick={(e) => { try { e.target.showPicker(); } catch(err) {} }}
//             onChange={e => handleChange('departDate', e.target.value)}
//           />
//           {formValues.departDate && (
//             <div className="text-xs text-slate-400 mt-1 truncate">
//               {new Date(formValues.departDate).toLocaleDateString('en-US', { weekday: 'long' })}
//             </div>
//           )}
//         </div>
//         <div className="flex-[0.8] relative flex flex-col justify-center px-4 py-3 hover:bg-blue-50/50 transition-colors cursor-pointer rounded-lg group">
//           <label className="mb-1 text-sm font-semibold text-slate-500 flex items-center gap-1 cursor-pointer">
//             Class <span className="text-blue-500">∨</span>
//           </label>
//           <div className="w-full text-3xl font-black text-ink truncate">
//             {formValues.classType}
//           </div>
//           <select 
//             className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
//             value={formValues.classType}
//             onChange={e => handleChange('classType', e.target.value)}
//           >
//             {['ALL', 'SL', '3A', '2A', '1A', 'CC'].map(c => (
//               <option key={c} value={c}>{c}</option>
//             ))}
//           </select>
//           <div className="text-xs text-slate-400 mt-1 truncate">
//             {formValues.classType === 'ALL' ? 'All Class' : `${formValues.classType} Class`}
//           </div>
//         </div>
//       </div>

//       <div className="mt-8 flex justify-center absolute -bottom-6 left-1/2 -translate-x-1/2">
//         <Button type="submit" className="min-w-[220px] text-xl shadow-xl py-4 px-10 rounded-full font-extrabold bg-[#008cff] text-white">
//           SEARCH
//         </Button>
//       </div>
//     </form>
//   );
// }






// import { useState } from "react";

// export default function TrainSearchCard() {
//   const [mode, setMode] = useState("book");
//   const [pnr, setPnr] = useState("");
//   const [train, setTrain] = useState("");

//   return (
//     <div className="p-4">

//       {/* TOGGLES */}
//       <div className="flex gap-6 mb-6 font-semibold">
//         <label className="flex items-center gap-2">
//           <input type="radio" checked={mode === "book"} onChange={() => setMode("book")} />
//           Book Train Tickets
//         </label>

//         <label className="flex items-center gap-2">
//           <input type="radio" checked={mode === "pnr"} onChange={() => setMode("pnr")} />
//           Check PNR Status
//         </label>

//         <label className="flex items-center gap-2">
//           <input type="radio" checked={mode === "live"} onChange={() => setMode("live")} />
//           Live Train Status
//         </label>
//       </div>

//       {/* BOOK */}
//       {mode === "book" && (
//         <div className="text-center text-slate-400">
//           (your existing booking UI stays here)
//         </div>
//       )}

//       {/* PNR */}
//       {mode === "pnr" && (
//         <div className="bg-slate-100 p-6 rounded-xl">
//           <p className="text-sm mb-2">PNR Number</p>
//           <input
//             type="text"
//             maxLength={10}
//             value={pnr}
//             onChange={(e) => {
//               const val = e.target.value.replace(/\D/g, "");
//               setPnr(val);
//             }}
//             placeholder="Enter 10 digit PNR"
//             className="w-full text-3xl font-bold bg-transparent outline-none"
//           />

//           <button
//             disabled={pnr.length !== 10}
//             className="mt-6 w-full bg-gray-300 text-white py-3 rounded-full font-bold disabled:opacity-50"
//             onClick={() => alert("Fetch PNR API")}
//           >
//             CHECK STATUS
//           </button>
//         </div>
//       )}

//       {/* LIVE */}
//       {mode === "live" && (
//         <div className="bg-slate-100 p-6 rounded-xl grid md:grid-cols-3 gap-4">
//           <input
//             placeholder="Train Number"
//             className="p-3 rounded bg-white"
//             value={train}
//             onChange={(e) => setTrain(e.target.value)}
//           />
//           <input placeholder="Your Stop" className="p-3 rounded bg-white" />
//           <input type="date" className="p-3 rounded bg-white" />

//           <button
//             className="md:col-span-3 bg-gray-300 text-white py-3 rounded-full font-bold"
//             onClick={() => alert("Fetch Live Status API")}
//           >
//             CHECK STATUS
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }






import { useState } from "react";

export default function TrainSearchCard() {
  const [mode, setMode] = useState("book");

  // Book
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  // PNR
  const [pnr, setPnr] = useState("");

  // Live
  const [train, setTrain] = useState("");
  const [station, setStation] = useState("");
  const [liveDate, setLiveDate] = useState("");

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // ================= MOCK APIs =================
  const fetchPNR = () => {
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setResult({
        type: "pnr",
        status: "CONFIRMED",
        train: "Rajdhani Express",
        route: "Delhi → Mumbai",
        seat: "B2-45",
      });
      setLoading(false);
    }, 1000);
  };

  const fetchLive = () => {
    setLoading(true);
    setResult(null);

    setTimeout(() => {
      setResult({
        type: "live",
        train: train || "12002",
        status: "Running On Time",
        next: "Mathura",
        delay: "0 mins",
      });
      setLoading(false);
    }, 1000);
  };

  const searchTrain = () => {
    alert(`Searching trains from ${from} to ${to}`);
  };

  return (
    <div className="w-full">

      {/* ===== TOGGLES ===== */}
      <div className="flex gap-6 mb-6 text-sm font-semibold">
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" checked={mode === "book"} onChange={() => setMode("book")} />
          Book Train Tickets
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" checked={mode === "pnr"} onChange={() => setMode("pnr")} />
          Check PNR Status
        </label>

        <label className="flex items-center gap-2 cursor-pointer">
          <input type="radio" checked={mode === "live"} onChange={() => setMode("live")} />
          Live Train Status
        </label>
      </div>

      {/* ===== BOOK TRAIN ===== */}
      {mode === "book" && (
        <div className="bg-slate-100 rounded-xl p-6">
          <div className="grid md:grid-cols-3 gap-4">
            <input
              placeholder="From"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="p-3 rounded bg-white outline-none"
            />

            <input
              placeholder="To"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="p-3 rounded bg-white outline-none"
            />

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="p-3 rounded bg-white outline-none"
            />
          </div>

          <button
            onClick={searchTrain}
            className="mt-6 w-full rounded-full py-3 font-bold bg-red-500 text-white"
          >
            SEARCH TRAINS
          </button>e
        </div>
      )}

      {/* ===== PNR ===== */}
      {mode === "pnr" && (
        <div className="bg-slate-100 rounded-xl p-6">
          <p className="text-sm mb-2">PNR Number</p>

          <input
            value={pnr}
            maxLength={10}
            onChange={(e) => {
              const val = e.target.value.replace(/\D/g, "");
              setPnr(val);
            }}
            placeholder="Enter 10 digit PNR"
            className="text-3xl font-bold w-full bg-transparent outline-none"
          />

          <button
            disabled={pnr.length !== 10 || loading}
            onClick={fetchPNR}
            className="mt-6 w-full rounded-full py-3 font-bold bg-gray-400 text-white disabled:opacity-50"
          >
            {loading ? "CHECKING..." : "CHECK STATUS"}
          </button>
        </div>
      )}

      {/* ===== LIVE ===== */}
      {mode === "live" && (
        <div className="bg-slate-100 rounded-xl p-6">
          <div className="grid md:grid-cols-3 gap-4">
            <input
              value={train}
              onChange={(e) => setTrain(e.target.value)}
              placeholder="Train Number / Name"
              className="p-3 rounded bg-white outline-none"
            />

            <input
              value={station}
              onChange={(e) => setStation(e.target.value)}
              placeholder="Your Stop (optional)"
              className="p-3 rounded bg-white outline-none"
            />

            <input
              type="date"
              value={liveDate}
              onChange={(e) => setLiveDate(e.target.value)}
              className="p-3 rounded bg-white outline-none"
            />
          </div>

          <button
            onClick={fetchLive}
            disabled={loading}
            className="mt-6 w-full rounded-full py-3 font-bold bg-gray-400 text-white"
          >
            {loading ? "CHECKING..." : "CHECK STATUS"}
          </button>
        </div>
      )}

      {/* ===== RESULT ===== */}
      {result && (
        <div className="mt-6 bg-white border rounded-xl p-4 text-sm">
          {result.type === "pnr" && (
            <>
              <p><b>Status:</b> {result.status}</p>
              <p><b>Train:</b> {result.train}</p>
              <p><b>Route:</b> {result.route}</p>
              <p><b>Seat:</b> {result.seat}</p>
            </>
          )}

          {result.type === "live" && (
            <>
              <p><b>Train:</b> {result.train}</p>
              <p><b>Status:</b> {result.status}</p>
              <p><b>Next Station:</b> {result.next}</p>
              <p><b>Delay:</b> {result.delay}</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
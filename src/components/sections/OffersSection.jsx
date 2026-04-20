// import LoadingBlock from '../common/LoadingBlock';

// export default function OffersSection({ title = 'Offers', items, loading }) {
//   const tabs = ['All Offers', 'Bank Offers', 'Flights', 'Hotels', 'Cabs', 'Buses', 'Holidays'];

//   return (
//     <section className="bg-white rounded-[16px] shadow-sm border border-slate-200 mt-12 p-6 md:p-8">
//       <div className="flex flex-col md:flex-row md:items-center border-b border-slate-200 pb-4 mb-6">
//         <h2 className="text-3xl font-extrabold text-ink mr-8">{title}</h2>
//         <div className="flex gap-6 overflow-x-auto scrollbar-none font-semibold text-slate-500 mt-4 md:mt-0 flex-1">
//           {tabs.map((tab, idx) => (
//             <button key={tab} className={`whitespace-nowrap pb-4 -mb-[17px] border-b-2 transition ${idx === 0 ? 'text-blue-500 border-blue-500' : 'border-transparent hover:text-blue-500'}`}>
//               {tab}
//             </button>
//           ))}
//         </div>
//         <button className="hidden md:flex items-center gap-2 text-blue-500 font-bold uppercase text-sm whitespace-nowrap">
//           View All <span className="text-xl leading-none">&rarr;</span>
//         </button>
//       </div>

//       <div className="grid gap-6 md:grid-cols-2">
//         {loading
//           ? Array.from({ length: 4 }).map((_, index) => <LoadingBlock key={index} lines={3} />)
//           : items.slice(0, 4).map((offer) => (
//               <article key={offer.id} className="flex gap-4 p-4 rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition">
//                 <img src={offer.image} alt={offer.title} className="w-[120px] h-[120px] object-cover rounded-lg shrink-0" />
//                 <div className="flex flex-col justify-between flex-1">
//                   <div>
//                     <div className="flex items-center justify-between mb-1">
//                       <span className="text-[10px] font-bold text-slate-400 uppercase">{offer.label}</span>
//                       <span className="text-[10px] text-slate-400">T&C APPLY</span>
//                     </div>
//                     <h3 className="text-lg font-bold leading-tight text-ink line-clamp-2">{offer.title}</h3>
//                     <p className="mt-1 text-sm text-slate-500 line-clamp-1 border-b border-slate-100 pb-2">{offer.description}</p>
//                   </div>
//                   <div className="flex items-center justify-between mt-2">
//                     <button className="text-sm font-bold text-blue-500 uppercase">Book Now</button>
//                   </div>
//                 </div>
//               </article>
//             ))}
//       </div>
//     </section>
//   );
// }


// ----



// import { useState, useRef } from "react";
// import LoadingBlock from "../common/LoadingBlock";

// export default function OffersSection({ title = "Offers", offersData, loading }) {
//   const tabs = [
//     "All Offers",
//     "Flights",
//     "Hotels",
//     "Cabs",
//     "Trains",
//     "Bank Offers",
//     "Activities",
//   ];

//   const [activeTab, setActiveTab] = useState("All Offers");
//   const scrollRef = useRef();

//   const scroll = (dir) => {
//     const container = scrollRef.current;
//     if (!container) return;

//     const scrollAmount = 350;
//     container.scrollBy({
//       left: dir === "left" ? -scrollAmount : scrollAmount,
//       behavior: "smooth",
//     });
//   };

//   const filteredOffers =
//     activeTab === "All Offers"
//       ? offersData
//       : offersData.filter((o) => o.category === activeTab);

//   return (
//     <section className="bg-white rounded-2xl shadow-sm border border-slate-200 mt-10 p-6">
      
//       {/* HEADER */}
//       <div className="flex items-center justify-between border-b pb-4 mb-5">
//         <div className="flex items-center gap-8">
//           <h2 className="text-3xl font-bold text-gray-800">{title}</h2>

//           {/* TABS */}
//           <div className="flex gap-6 text-sm font-semibold text-gray-500">
//             {tabs.map((tab) => (
//               <button
//                 key={tab}
//                 onClick={() => setActiveTab(tab)}
//                 className={`pb-2 border-b-2 transition ${
//                   activeTab === tab
//                     ? "text-blue-500 border-blue-500"
//                     : "border-transparent hover:text-blue-500"
//                 }`}
//               >
//                 {tab}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* RIGHT CONTROLS */}
//         <div className="flex items-center gap-4">
//           <button className="text-blue-500 font-bold text-sm flex items-center gap-1">
//             VIEW ALL →
//           </button>

//           {/* ARROWS */}
//           <div className="flex gap-2">
//             <button
//               onClick={() => scroll("left")}
//               className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
//             >
//               ←
//             </button>
//             <button
//               onClick={() => scroll("right")}
//               className="w-8 h-8 rounded-full border flex items-center justify-center hover:bg-gray-100"
//             >
//               →
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* CAROUSEL */}
//       <div
//         ref={scrollRef}
//         className="flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth"
//       >
//         {loading
//           ? Array.from({ length: 5 }).map((_, i) => (
//               <div className="min-w-[420px]" key={i}>
//                 <LoadingBlock lines={3} />
//               </div>
//             ))
//           : filteredOffers.slice(0, 10).map((offer) => (
//               <div
//                 key={offer.id}
//                 className="min-w-[420px] bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition flex gap-4"
//               >
//                 {/* IMAGE */}
//                 <img
//                   src={offer.image}
//                   alt={offer.title}
//                   className="w-[110px] h-[110px] rounded-lg object-cover"
//                 />

//                 {/* CONTENT */}
//                 <div className="flex flex-col justify-between flex-1">
//                   <div>
//                     <div className="flex justify-between text-[10px] text-gray-400 font-semibold mb-1">
//                       <span>{offer.label}</span>
//                       <span>T&C APPLY</span>
//                     </div>

//                     <h3 className="text-lg font-bold leading-tight text-gray-800">
//                       {offer.title}
//                     </h3>

//                     <p className="text-sm text-gray-500 mt-1 border-b pb-2">
//                       {offer.description}
//                     </p>
//                   </div>

//                   {/* ACTIONS */}
//                   <div className="flex justify-between items-center mt-2">
//                     {offer.code && (
//                       <button
//                         onClick={() => {
//                           navigator.clipboard.writeText(offer.code);
//                           alert("Code copied!");
//                         }}
//                         className="text-xs font-semibold text-gray-600"
//                       >
//                         COPY CODE
//                       </button>
//                     )}

//                     <button
//                       onClick={() => alert("Redirecting...")}
//                       className="text-sm font-bold text-blue-500 uppercase"
//                     >
//                       {offer.cta || "BOOK NOW"}
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//       </div>
//     </section>
//   );
// }

//---


import { useState, useRef } from "react";
import LoadingBlock from "../common/LoadingBlock";

export default function OffersSection({ title = "Offers", loading = false }) {
  const tabs = [
    "All Offers",
    "Flights",
    "Hotels",
    "Cabs",
    "Trains",
    "Bank Offers",
    "Activities",
  ];

  const [activeTab, setActiveTab] = useState("All Offers");
  const scrollRef = useRef();

  // ✅ INTERNAL DATA (NO PROP NEEDED)
  const offersData = [
    // Flights
    ...Array.from({ length: 4 }).map((_, i) => ({
      id: `f-${i}`,
      category: "Flights",
      label: "INTL FLIGHTS",
      title: "Grab Up to 40% OFF*",
      description: "On flights, hotels & more",
      image: "data:image/jpeg;base64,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",
      cta: "BOOK NOW",
    })),

    // Hotels
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `h-${i}`,
      category: "Hotels",
      label: "HOTELS",
      title: "Flat 30% OFF on stays",
      description: "Luxury stays at best price",
      image: "data:image/jpeg;base64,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",
      cta: "BOOK NOW",
    })),

    // Cabs
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `c-${i}`,
      category: "Cabs",
      label: "CABS",
      title: "Outstation rides @ ₹10/km",
      description: "Reliable cab services",
      image: "https://promos.makemytrip.com/images//Desktop-OsCab-Routes-12Sep.jpg?im=Resize=(134,134)",
      cta: "BOOK NOW",
    })),

    // Trains
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `t-${i}`,
      category: "Trains",
      label: "TRAINS",
      title: "Flat ₹40 OFF",
      description: "On train bookings",
      image: "https://promos.makemytrip.com/appfest/2x//116X116-bhim-16022026.jpg?im=Resize=(134,134)",
      cta: "BOOK NOW",
    })),

    // Bank Offers
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `b-${i}`,
      category: "Bank Offers",
      label: "SBI CARD",
      title: "Get 15% OFF",
      description: "On flights & hotels",
      image: "https://source.unsplash.com/200x200/?bank",
      code: "SBI123",
      cta: "VIEW DETAILS",
    })),

    // Activities
    ...Array.from({ length: 10 }).map((_, i) => ({
      id: `a-${i}`,
      category: "Activities",
      label: "ACTIVITIES",
      title: "Up to 25% OFF",
      description: "Tours & attractions",
      image: "https://promos.makemytrip.com/appfest/2x//sbi-116x116-13042026.jpg?im=Resize=(134,134)",
      cta: "BOOK NOW",
    })),
  ];

  // FILTER
  const filteredOffers =
    activeTab === "All Offers"
      ? offersData
      : offersData.filter((o) => o.category === activeTab);

  // SCROLL
  const scroll = (dir) => {
    const container = scrollRef.current;
    if (!container) return;

    container.scrollBy({
      left: dir === "left" ? -350 : 350,
      behavior: "smooth",
    });
  };

  return (
    <section className="bg-white rounded-2xl shadow-sm border mt-10 p-6">
      
      {/* HEADER */}
      <div className="flex items-center justify-between border-b pb-4 mb-5">
        <div className="flex items-center gap-8">
          <h2 className="text-3xl font-bold">{title}</h2>

          <div className="flex gap-6 text-sm font-semibold text-gray-500">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 border-b-2 ${
                  activeTab === tab
                    ? "text-blue-500 border-blue-500"
                    : "border-transparent hover:text-blue-500"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">
          <button className="text-blue-500 font-bold text-sm">
            VIEW ALL →
          </button>

          <div className="flex gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-8 h-8 border rounded-full"
            >
              ←
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-8 h-8 border rounded-full"
            >
              →
            </button>
          </div>
        </div>
      </div>

      {/* CARDS */}
      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto scrollbar-hide"
      >
        {loading
          ? Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="min-w-[420px]">
                <LoadingBlock lines={3} />
              </div>
            ))
          : filteredOffers.slice(0, 10).map((offer) => (
              <div
                key={offer.id}
                className="min-w-[420px] border rounded-xl p-4 flex gap-4 hover:shadow-md"
              >
                <img
                  src={offer.image}
                  className="w-[110px] h-[110px] rounded-lg object-cover"
                />

                <div className="flex flex-col justify-between flex-1">
                  <div>
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>{offer.label}</span>
                      <span>T&C APPLY</span>
                    </div>

                    <h3 className="font-bold text-lg">{offer.title}</h3>

                    <p className="text-sm text-gray-500 border-b pb-2">
                      {offer.description}
                    </p>
                  </div>

                  <div className="flex justify-between mt-2">
                    {offer.code && (
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(offer.code);
                          alert("Code copied!");
                        }}
                        className="text-xs"
                      >
                        COPY CODE
                      </button>
                    )}

                    <button
                      onClick={() => alert("Redirecting...")}
                      className="text-blue-500 font-bold text-sm"
                    >
                      {offer.cta}
                    </button>
                  </div>
                </div>
              </div>
            ))}
      </div>
    </section>
  );
}
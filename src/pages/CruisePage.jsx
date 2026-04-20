import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';

const styles = `
.crp-page{background:#f2f2f2;padding-bottom:80px}
.crp-container{max-width:1200px;margin:0 auto;padding:0 20px}
.crp-hero{position:relative;min-height:520px;background-size:cover;background-position:center;display:flex;align-items:center;margin-bottom:40px}
.crp-overlay{position:absolute;inset:0;background:rgba(4,20,49,.66)}
.crp-inner{position:relative;display:grid;grid-template-columns:1.55fr 1fr;gap:30px;align-items:center;width:100%;padding:60px 0}
.crp-copy{color:#fff}
.crp-eyebrow{color:#cce4ff;text-transform:uppercase;letter-spacing:1.4px;font-weight:700;margin-bottom:16px;display:inline-block}
.crp-copy h1{font-size:54px;line-height:1.05;margin:0 0 18px}
.crp-copy p{font-size:18px;max-width:560px;margin:0 0 28px;color:rgba(255,255,255,.9)}
.crp-stats{display:flex;gap:18px;flex-wrap:wrap}
.crp-stats div{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);border-radius:18px;padding:18px 24px;min-width:150px}
.crp-stats strong{display:block;font-size:24px;margin-bottom:6px}
.crp-stats span{display:block;font-size:13px;color:#dbe7ff}
.crp-widget{background:#fff;border-radius:24px;box-shadow:0 30px 90px rgba(15,39,74,.15);padding:30px}
.crp-widget h2{font-size:24px;margin:0 0 22px}
.crp-fields{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-bottom:24px}
.crp-field{display:flex;flex-direction:column;gap:10px}
.crp-field label{font-size:12px;font-weight:700;text-transform:uppercase;color:#5f6d86}
.crp-select{border:1px solid #d9e3ef;border-radius:16px;padding:18px 20px;font-size:16px;color:#17212d;background:#f8fbff;width:100%}
.crp-button{width:100%;background:linear-gradient(93deg,#53b2fe,#065af3);color:#fff;border:none;border-radius:999px;padding:18px 0;font-size:17px;font-weight:800;cursor:pointer}
.crp-margin{margin-top:40px}
.crp-head{display:flex;justify-content:space-between;align-items:center;gap:18px;margin-bottom:24px;flex-wrap:wrap}
.crp-title{font-size:34px;font-weight:900;margin:0}
.crp-view{background:transparent;border:1px solid #0052d4;color:#0052d4;border-radius:999px;padding:14px 26px;font-weight:700;cursor:pointer}
.crp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
.crp-card{background:#fff;border-radius:24px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(15,39,74,.08)}
.crp-image{height:220px;background-size:cover;background-position:center}
.crp-body{padding:24px;display:grid;gap:18px}
.crp-badge{display:inline-flex;align-items:center;justify-content:center;padding:8px 14px;border-radius:999px;background:rgba(0,123,255,.12);color:#0052d4;font-weight:800;font-size:12px;width:fit-content}
.crp-body h3{font-size:22px;margin:0}
.crp-body p{margin:0;color:#5d6b7f}
.crp-body strong{font-size:24px;display:block;color:#17212d}
.crp-card-btn{background:linear-gradient(93deg,#53b2fe,#065af3);color:#fff;border:none;border-radius:999px;padding:14px 0;font-weight:800;cursor:pointer}
.crp-faq{background:#fff;border-radius:24px;padding:36px;margin-top:40px;box-shadow:0 25px 80px rgba(15,39,74,.08)}
.crp-faq h2{font-size:32px;font-weight:900;margin:0 0 28px;color:#17212d}
.crp-faq-list{display:grid;gap:14px}
.crp-faq-row{border:1px solid #e7eef7;border-radius:18px;padding:22px 24px;cursor:pointer;transition:box-shadow .2s ease}
.crp-faq-row:hover{box-shadow:0 15px 30px rgba(15,39,74,.06)}
.crp-faq-q{display:flex;justify-content:space-between;align-items:center;gap:16px}
.crp-faq-q h3{font-size:18px;margin:0;color:#17212d}
.crp-faq-icon{display:inline-flex;width:34px;height:34px;border-radius:50%;background:#eef4ff;color:#0052d4;align-items:center;justify-content:center;transition:transform .25s ease}
.crp-faq-icon.open{transform:rotate(180deg)}
.crp-faq-a{margin-top:18px;color:#4a4a4a;font-size:15px;line-height:1.75}
@media (max-width:980px){.crp-inner,.crp-grid{grid-template-columns:1fr}}
@media (max-width:700px){.crp-copy h1{font-size:36px}.crp-stats{flex-direction:column}.crp-fields{grid-template-columns:1fr}}
`;

const cruises = [
  { id: 'dubai', title: 'Dubai & Arabia', price: 18999, badge: 'Best Seller', img: 'https://imgak.mmtcdn.com/pwa_v2/dynamic_assets/2023/12/22/ee7c2f58-2ef7-4587-b7f7-80251d8bc8b6.jpg' },
  { id: 'goa', title: 'Goa Cruise', price: 12499, badge: 'Top Pick', img: 'https://hldak.mmtcdn.com/prod-s3-hld-hpcmsadmin/holidays/images/phonixImages/Kochi_cruise_final.jpg' },
  { id: 'thailand', title: 'Thailand Cruise', price: 22799, badge: 'Limited Offer', img: 'https://hldak.mmtcdn.com/prod-s3-hld-hpcmsadmin/holidays/images/phonixImages/Australia_cruise_final.jpg' },
];

const faqData = [
  { q: 'What documents are required to board the cruise?', a: 'Guests must present a valid passport or government-issued ID, cruise ticket, and any required visas based on their itinerary.' },
  { q: 'When should I arrive for check-in?', a: 'Arrive at least 3 hours before departure. Boarding usually closes 1 to 2 hours before the ship sails.' },
  { q: 'How much luggage can I carry?', a: 'Luggage allowance varies by cruise line. Generally, two checked bags and one cabin bag are permitted.' },
  { q: 'What is included in the cruise fare?', a: 'Standard accommodation, most meals, entertainment, and onboard facilities are included. Premium services may cost extra.' },
];

export default function CruisePage() {
  const navigate = useNavigate();
  const { addToCart } = useGlobal();
  const [openFaq, setOpenFaq] = useState(null);
  const [destination, setDestination] = useState('Dubai & Arabia');
  const [month, setMonth] = useState('October');

  function handleSearchCruise() {
    addToCart({
      cartKey: `cruise-${destination}-${month}`,
      moduleSlug: 'cruise',
      moduleLabel: 'Cruise',
      title: destination,
      subtitle: `Departure month: ${month}`,
      optionLabel: 'Cruise Search Package',
      price: 18999,
    });
    navigate('/checkout');
  }

  return (
    <>
      <style>{styles}</style>
      <div className="crp-page">
        <section className="crp-hero" style={{ backgroundImage: "url('https://hldak.mmtcdn.com/prod-s3-hld-hpcmsadmin/holidays/images/phonixImages/Cordelia_cruise_main.jpg')" }}>
          <div className="crp-overlay" />
          <div className="crp-container crp-inner">
            <div className="crp-copy">
              <span className="crp-eyebrow">Cruise</span>
              <h1>Find your perfect cruise vacation</h1>
              <p>Search and book domestic or international cruises with exclusive packages, strong pricing, and expert support.</p>
              <div className="crp-stats">
                <div><strong>100+</strong><span>Cruise itineraries</span></div>
                <div><strong>30+</strong><span>Popular routes</span></div>
                <div><strong>24x7</strong><span>Assistance</span></div>
              </div>
            </div>

            <div className="crp-widget">
              <h2>Search Cruises</h2>
              <div className="crp-fields">
                <div className="crp-field">
                  <label>Cruising To</label>
                  <select value={destination} onChange={(event) => setDestination(event.target.value)} className="crp-select">
                    <option>Dubai & Arabia</option>
                    <option>Goa Cruise</option>
                    <option>Thailand Cruise</option>
                  </select>
                </div>
                <div className="crp-field">
                  <label>Departure Month</label>
                  <select value={month} onChange={(event) => setMonth(event.target.value)} className="crp-select">
                    <option>October</option>
                    <option>November</option>
                    <option>December</option>
                  </select>
                </div>
              </div>
              <button type="button" className="crp-button" onClick={handleSearchCruise}>Search Cruises</button>
            </div>
          </div>
        </section>

        <section className="crp-container crp-margin">
          <div className="crp-head">
            <div>
              <h2 className="crp-title">Popular cruise routes</h2>
              <p>Explore trending destinations, curated experiences, and quick booking access.</p>
            </div>
            <button type="button" className="crp-view">View all cruises</button>
          </div>

          <div className="crp-grid">
            {cruises.map((item) => (
              <article className="crp-card" key={item.id}>
                <div className="crp-image" style={{ backgroundImage: `url('${item.img}')` }} />
                <div className="crp-body">
                  <span className="crp-badge">{item.badge}</span>
                  <h3>{item.title}</h3>
                  <p>Starting from</p>
                  <strong>Rs. {item.price}</strong>
                  <button
                    type="button"
                    className="crp-card-btn"
                    onClick={() => {
                      addToCart({
                        cartKey: `cruise-card-${item.id}`,
                        moduleSlug: 'cruise',
                        moduleLabel: 'Cruise',
                        title: item.title,
                        subtitle: item.badge,
                        optionLabel: 'Cruise Cabin Package',
                        price: item.price,
                      });
                    }}
                  >
                    Book Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="crp-container crp-faq">
          <h2>Cruise FAQs - What to Know Before You Sail</h2>
          <div className="crp-faq-list">
            {faqData.map((item, index) => (
              <div className="crp-faq-row" key={item.q} onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                <div className="crp-faq-q">
                  <h3>{item.q}</h3>
                  <span className={`crp-faq-icon ${openFaq === index ? 'open' : ''}`}>&#x2B9F;</span>
                </div>
                {openFaq === index ? <p className="crp-faq-a">{item.a}</p> : null}
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

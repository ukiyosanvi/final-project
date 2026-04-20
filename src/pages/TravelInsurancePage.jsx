import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';
import './TravelInsurancePage.css';

const protectionPlans = [
  {
    id: 'delay',
    title: 'Flight Delay Protection',
    subtitle: 'Flat compensation for 1 hour delay',
    price: 199,
    tag: 'new',
  },
  {
    id: 'passport',
    title: 'Passport Loss Protection',
    subtitle: 'Safeguard your passport at just Rs. 19',
    price: 19,
  },
  {
    id: 'baggage',
    title: 'Baggage Loss Protection',
    subtitle: 'Stay covered in case of lost baggage',
    price: 149,
  },
];

const insuranceProducts = [
  {
    id: 'medical',
    title: 'Travel + Medical Insurance',
    highlight: '99% Claim Settlement Ratio',
    image: 'https://imgak.mmtcdn.com/pwa_v3/pwa_commons_assets/desktop/insurance1.jpg',
    copy: 'Worldwide travel and medical insurance with OPD benefits and instant policy issuance.',
    price: 326,
  },
  {
    id: 'annual',
    title: 'Annual Multi Trip Insurance',
    highlight: 'Recommended for frequent travelers',
    image: 'https://imgak.mmtcdn.com/pwa_v3/pwa_commons_assets/desktop/insurance2.jpg',
    copy: 'Unlimited trips with automatic protection every time you travel abroad for one full year.',
    price: 1599,
  },
  {
    id: 'student',
    title: 'Global Student Insurance',
    highlight: 'For students traveling abroad',
    image: 'https://imgak.mmtcdn.com/pwa_v3/pwa_commons_assets/desktop/insurance3.jpg',
    copy: 'Affordable long-term protection for up to two years with broad global coverage.',
    price: 2199,
  },
  {
    id: 'byte',
    title: 'Travel Protection Plans',
    highlight: 'Byte-sized protection plans',
    image: 'https://imgak.mmtcdn.com/pwa_v3/pwa_commons_assets/desktop/insurance4.jpg',
    copy: 'Fixed-payout protection for delays, passport issues, and baggage loss.',
    price: 499,
  },
];

const faqData = [
  {
    q: 'What benefits are included when purchasing travel insurance?',
    a: 'Travel insurance covers medical emergencies, trip cancellations, baggage loss, flight delays, emergency evacuation, and 24/7 support depending on the selected plan.',
  },
  {
    q: 'What are the exclusions when purchasing travel insurance?',
    a: 'Common exclusions include pre-existing conditions, high-risk activities, travel to countries under government warnings, and incidents related to alcohol or drug influence.',
  },
  {
    q: 'What is the claim process for travel insurance?',
    a: 'Contact the insurer by phone or email, submit the claim form with tickets and supporting documents, and claims are usually processed within 30 days.',
  },
];

export default function TravelInsurancePage() {
  const navigate = useNavigate();
  const { addToCart } = useGlobal();
  const [selectedPlan, setSelectedPlan] = useState('regular');
  const [openFaq, setOpenFaq] = useState(null);

  const planPricing = useMemo(
    () => ({
      regular: { premium: 466, contribution: 140, payable: 326 },
      student: { premium: 699, contribution: 210, payable: 489 },
    }),
    [],
  );

  const activePricing = planPricing[selectedPlan];

  function addInsuranceToCart(item, optionLabel = 'Insurance Cover') {
    addToCart({
      cartKey: `insurance-${item.id}-${optionLabel.replace(/\s+/g, '-').toLowerCase()}`,
      moduleSlug: 'insurance',
      moduleLabel: 'Insurance',
      title: item.title,
      subtitle: item.subtitle || item.copy,
      optionLabel,
      price: item.price,
    });
  }

  function handleHeroCheckout() {
    addInsuranceToCart(
      {
        id: `hero-${selectedPlan}`,
        title: selectedPlan === 'student' ? 'Student Travel Insurance' : 'Regular Travel Insurance',
        subtitle: 'International trip cover with medical assistance',
        price: activePricing.payable,
      },
      selectedPlan === 'student' ? 'Student Plan' : 'Regular Plan',
    );
    navigate('/checkout');
  }

  return (
    <div className="ti-page">
      <section
        className="ti-hero"
        style={{ backgroundImage: "url('https://imgak.mmtcdn.com/pwa_v3/pwa_commons_assets/desktop/bg6.jpg')" }}
      >
        <div className="ti-hero-overlay" />
        <div className="ti-container ti-hero-inner">
          <div className="ti-hero-copy">
            <span className="ti-eyebrow">Travel Insurance</span>
            <h1>Protect your trip with comprehensive travel cover</h1>
            <p>International travel and medical insurance for single and multi-trip journeys, with fast claims and trusted support.</p>
          </div>

          <div className="ti-card">
            <div className="ti-tabs">
              <button type="button" className="ti-tab active">Single Trip</button>
              <button type="button" className="ti-tab">Annual Multi Trip <span className="ti-pill-new">new</span></button>
            </div>

            <div className="ti-fields">
              <div className="ti-field">
                <label>Country / Region</label>
                <div className="ti-field-value">Thailand <small>1 country</small></div>
              </div>
              <div className="ti-field">
                <label>Start Date</label>
                <div className="ti-field-value">20 Apr '26 <small>Monday</small></div>
              </div>
              <div className="ti-field">
                <label>End Date</label>
                <div className="ti-field-value">24 Apr '26 <small>Friday</small></div>
              </div>
              <div className="ti-field">
                <label>No. of Travellers</label>
                <div className="ti-field-value">1 Traveller</div>
              </div>
            </div>

            <div className="ti-plan-row">
              <span>Type of Plan</span>
              <div className="ti-plan-types">
                <button
                  type="button"
                  className={selectedPlan === 'regular' ? 'ti-plan-pill active' : 'ti-plan-pill'}
                  onClick={() => setSelectedPlan('regular')}
                >
                  Regular
                </button>
                <button
                  type="button"
                  className={selectedPlan === 'student' ? 'ti-plan-pill active' : 'ti-plan-pill'}
                  onClick={() => setSelectedPlan('student')}
                >
                  Student
                </button>
              </div>
            </div>

            <button type="button" className="ti-cta" onClick={handleHeroCheckout}>
              Explore Plans & Checkout
            </button>
          </div>
        </div>
      </section>

      <section className="ti-container ti-section">
        <div className="ti-section-head">
          <h2>Travel Protection Plans</h2>
          <div className="ti-badge">100% cashless claims</div>
        </div>
        <div className="ti-plan-grid">
          {protectionPlans.map((item) => (
            <article key={item.id} className="ti-plan-card">
              <div className="ti-plan-card-top">
                <span>{item.title}</span>
                {item.tag ? <span className="ti-card-tag">{item.tag}</span> : null}
              </div>
              <p>{item.subtitle}</p>
              <div className="ti-plan-card-footer">
                <strong>From Rs. {item.price}</strong>
                <button type="button" onClick={() => addInsuranceToCart(item)}>
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="ti-pay-section">
        <div className="ti-container">
          <h2>We Pay to Secure Your Travel Plans</h2>
          <p>Book your travel insurance with us and we will contribute up to 40% of the premium. This exclusive offer is available only for our customers.</p>
          <div className="ti-payment-example">
            <div className="ti-payment-row">
              <span>Premium</span>
              <strong>Rs. {activePricing.premium}</strong>
            </div>
            <div className="ti-payment-row highlight">
              <span>BlissTrip Contribution (30%)</span>
              <strong>- Rs. {activePricing.contribution}</strong>
            </div>
            <div className="ti-payment-row total">
              <span>You Pay Only</span>
              <strong>Rs. {activePricing.payable}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="ti-container ti-why-section">
        <h2>Why Buy From Us?</h2>
        <p>Join 1.2 million happy travelers who trusted us this month. Our plans offer comprehensive global coverage, instant cashless claims, and exclusive OPD benefits.</p>
        <div className="ti-why-grid">
          {[
            ['99%', 'Claim Settlement Ratio'],
            ['100%', 'Cashless Claims'],
            ['24x7', 'Customer support by Tata AIG'],
            ['12 Lakh+', 'Happy customers in last month'],
            ['Easy Pay', 'Use your earned credits to buy'],
          ].map(([value, label]) => (
            <div key={label} className="ti-why-card">
              <div className="ti-why-stat">{value}</div>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="ti-offering-section">
        <div className="ti-container">
          <h2>Our Offering & Benefits</h2>
          <p>Protect your trips with comprehensive travel and medical insurance powered by trusted partners. Coverage includes trip cancellations, delays, lost luggage, and medical expenses.</p>
          <div className="ti-offering-grid">
            {insuranceProducts.map((item) => (
              <article key={item.id} className="ti-offering-card">
                <span className="ti-visa-badge">Visa Compliant</span>
                <h3>{item.title}</h3>
                <p className="ti-highlight-text">{item.highlight}</p>
                <div className="ti-offering-image" style={{ backgroundImage: `url('${item.image}')` }} />
                <p>{item.copy}</p>
                <div className="ti-offering-footer">
                  <strong>From Rs. {item.price}</strong>
                  <button type="button" onClick={() => addInsuranceToCart(item)}>
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ti-container ti-faq-section">
        <h2>All Your Travel Safety Questions Answered</h2>
        <div className="ti-faq-list">
          {faqData.map((faq, index) => (
            <div key={faq.q} className="ti-faq-item" onClick={() => setOpenFaq(openFaq === index ? null : index)}>
              <div className="ti-faq-question">
                <p>{faq.q}</p>
                <span className={`ti-faq-toggle ${openFaq === index ? 'open' : ''}`}>{openFaq === index ? '−' : '+'}</span>
              </div>
              {openFaq === index ? <div className="ti-faq-answer">{faq.a}</div> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="ti-container ti-links-section">
        <div className="ti-links-group">
          <h3>Our Product</h3>
          <p>International Flights, Hotels, Holiday Packages, Travel Insurance, Student Travel Insurance, Senior Citizen Travel Insurance, Book Bus Ticket, Book Train Ticket, Cab Booking, Forex Card, Cruise Booking.</p>
        </div>
        <div className="ti-links-group">
          <h3>Travel Insurance For</h3>
          <p>Travel Insurance Asia, Thailand, USA, Dubai, Canada, Singapore, Vietnam, Europe, UK, Bali, Australia, Germany, Malaysia, Japan, Turkey and Bhutan.</p>
        </div>
        <div className="ti-links-group">
          <h3>Top Currency</h3>
          <p>Dubai Currency, Kuwait Currency, Qatar Currency, Indonesia Currency, Malaysia Currency, UK Currency, Canada Currency, Japan Currency, US Currency, Singapore Currency and Thailand Currency.</p>
        </div>
      </section>
    </div>
  );
}

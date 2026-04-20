import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobal } from '../context/GlobalContext';

const styles = `
.fx-page { background: #f8fafc; padding-bottom: 80px; min-height: 100vh; }
.fx-container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
.fx-hero { position: relative; min-height: 480px; background-size: cover; background-position: center; display: flex; align-items: center; margin-bottom: 40px; }
.fx-overlay { position: absolute; inset: 0; background: linear-gradient(135deg, rgba(15,23,42,0.9) 0%, rgba(30,58,138,0.7) 100%); }
.fx-inner { position: relative; display: grid; grid-template-columns: 1.2fr 1fr; gap: 40px; align-items: center; width: 100%; padding: 60px 0; }
.fx-copy { color: #fff; }
.fx-eyebrow { color: #38bdf8; text-transform: uppercase; letter-spacing: 1.5px; font-weight: 800; margin-bottom: 16px; display: inline-block; font-size: 14px; }
.fx-copy h1 { font-size: 56px; line-height: 1.1; margin: 0 0 20px; font-weight: 900; }
.fx-copy p { font-size: 18px; max-width: 500px; margin: 0 0 32px; color: #cbd5e1; line-height: 1.6; }
.fx-stats { display: flex; gap: 20px; flex-wrap: wrap; }
.fx-stats div { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 16px; padding: 16px 24px; backdrop-filter: blur(8px); }
.fx-stats strong { display: block; font-size: 28px; margin-bottom: 4px; font-weight: 800; }
.fx-stats span { display: block; font-size: 14px; color: #bae6fd; font-weight: 600; }
.fx-widget { background: #fff; border-radius: 24px; box-shadow: 0 25px 50px -12px rgba(0,0,0,0.25); padding: 32px; }
.fx-widget h2 { font-size: 24px; margin: 0 0 24px; font-weight: 800; color: #0f172a; }
.fx-fields { display: grid; grid-template-columns: 1fr; gap: 20px; margin-bottom: 24px; }
.fx-field { display: flex; flex-direction: column; gap: 8px; }
.fx-field label { font-size: 13px; font-weight: 700; text-transform: uppercase; color: #64748b; letter-spacing: 0.5px; }
.fx-input-wrapper { position: relative; display: flex; align-items: center; }
.fx-input { border: 2px solid #e2e8f0; border-radius: 12px; padding: 16px 20px; font-size: 18px; font-weight: 700; color: #0f172a; background: #f8fafc; width: 100%; transition: border-color 0.2s; }
.fx-input:focus { outline: none; border-color: #3b82f6; }
.fx-currency-addon { position: absolute; right: 16px; font-weight: 800; color: #3b82f6; font-size: 18px; }
.fx-button { width: 100%; background: linear-gradient(to right, #2563eb, #3b82f6); color: #fff; border: none; border-radius: 12px; padding: 18px 0; font-size: 18px; font-weight: 800; cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; }
.fx-button:hover { transform: translateY(-2px); box-shadow: 0 10px 25px -5px rgba(59,130,246,0.5); }
.fx-section { margin-top: 60px; }
.fx-head { text-align: center; margin-bottom: 40px; }
.fx-title { font-size: 36px; font-weight: 900; color: #0f172a; margin: 0 0 16px; }
.fx-subtitle { font-size: 18px; color: #64748b; max-width: 600px; margin: 0 auto; }
.fx-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
.fx-card { background: #fff; border-radius: 20px; padding: 30px; box-shadow: 0 10px 15px -3px rgba(0,0,0,0.05); border: 1px solid #e2e8f0; transition: transform 0.2s; text-align: center; }
.fx-card:hover { transform: translateY(-5px); border-color: #cbd5e1; }
.fx-icon-box { width: 64px; height: 64px; border-radius: 16px; background: #eff6ff; color: #3b82f6; display: flex; align-items: center; justify-content: center; font-size: 32px; font-weight: 900; margin: 0 auto 20px; }
.fx-card h3 { font-size: 22px; font-weight: 800; margin: 0 0 12px; color: #0f172a; }
.fx-card p { color: #64748b; line-height: 1.6; margin: 0; }
@media (max-width: 900px) { .fx-inner { grid-template-columns: 1fr; gap: 30px; } .fx-copy h1 { font-size: 42px; } }
`;

const benefits = [
  { id: '1', title: 'Zero Markup', desc: 'Exchange currency at true mid-market rates with absolutely no hidden fees or markups.', icon: '%' },
  { id: '2', title: 'Doorstep Delivery', desc: 'Get your forex card and currency notes delivered securely to your home within 24 hours.', icon: '🚚' },
  { id: '3', title: 'Multi-Currency', desc: 'Load up to 15 different currencies on a single card and travel the world seamlessly.', icon: '🌍' },
];

export default function ForexPage() {
  const navigate = useNavigate();
  const { addToCart } = useGlobal();
  const [currency, setCurrency] = useState('USD');
  const [amount, setAmount] = useState('1000');

  // Simple mock conversion rate
  const rates = { USD: 83.5, EUR: 89.2, GBP: 104.5, AED: 22.7, AUD: 54.1 };
  const inrValue = (parseFloat(amount || 0) * (rates[currency] || 80)).toLocaleString('en-IN', { maximumFractionDigits: 0 });

  function handleBuyForex() {
    addToCart({
      cartKey: `forex-${currency}-${amount}`,
      moduleSlug: 'forex',
      moduleLabel: 'Forex',
      title: `${amount} ${currency} Forex Card`,
      subtitle: 'Doorstep Delivery included',
      optionLabel: 'Multi-Currency Card Load',
      price: parseFloat(amount || 0) * (rates[currency] || 80),
    });
    navigate('/checkout');
  }

  return (
    <>
      <style>{styles}</style>
      <div className="fx-page">
        <section className="fx-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1600&q=80')" }}>
          <div className="fx-overlay" />
          <div className="fx-container fx-inner">
            <div className="fx-copy">
              <span className="fx-eyebrow">Travel Money</span>
              <h1>Smart Forex for Global Travelers</h1>
              <p>Carry your money safely across borders with our zero-markup multi-currency forex cards. Instant reload and 24x7 support.</p>
              <div className="fx-stats">
                <div><strong>15+</strong><span>Currencies Supported</span></div>
                <div><strong>0%</strong><span>Cross-Currency Markup</span></div>
              </div>
            </div>

            <div className="fx-widget">
              <h2>Buy Forex / Reload Card</h2>
              <div className="fx-fields">
                <div className="fx-field">
                  <label>Select Currency</label>
                  <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="fx-input">
                    <option value="USD">US Dollar (USD)</option>
                    <option value="EUR">Euro (EUR)</option>
                    <option value="GBP">British Pound (GBP)</option>
                    <option value="AED">UAE Dirham (AED)</option>
                    <option value="AUD">Australian Dollar (AUD)</option>
                  </select>
                </div>
                <div className="fx-field">
                  <label>Foreign Currency Amount</label>
                  <div className="fx-input-wrapper">
                    <input 
                      type="number" 
                      value={amount} 
                      onChange={(e) => setAmount(e.target.value)} 
                      className="fx-input" 
                      min="100"
                    />
                    <span className="fx-currency-addon">{currency}</span>
                  </div>
                </div>
                
                <div style={{ background: '#f1f5f9', padding: '16px', borderRadius: '12px', marginTop: '8px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', color: '#64748b', fontSize: '14px', fontWeight: '600' }}>
                    <span>Exchange Rate</span>
                    <span>1 {currency} = ₹{rates[currency]}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ color: '#0f172a', fontWeight: '800', fontSize: '16px' }}>Total You Pay</span>
                    <span style={{ color: '#2563eb', fontWeight: '900', fontSize: '24px' }}>₹{inrValue}</span>
                  </div>
                </div>
              </div>
              <button type="button" className="fx-button" onClick={handleBuyForex}>Book Forex Now</button>
            </div>
          </div>
        </section>

        <section className="fx-container fx-section">
          <div className="fx-head">
            <h2 className="fx-title">Why choose our Forex Card?</h2>
            <p className="fx-subtitle">The smartest way to carry money abroad, designed specifically for international travelers and students.</p>
          </div>
          <div className="fx-grid">
            {benefits.map(benefit => (
              <div key={benefit.id} className="fx-card">
                <div className="fx-icon-box">{benefit.icon}</div>
                <h3>{benefit.title}</h3>
                <p>{benefit.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

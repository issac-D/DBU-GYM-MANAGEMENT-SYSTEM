import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import './Plans.css';

const plans = [
  {
    name: 'Basic',
    priceMonthly: 15,
    priceYearly: 150,
    features: ['Gym Access 6AM–10PM', 'Locker Room', 'Free Wi-Fi', '1 Guest Pass/Month'],
    popular: false,
  },
  {
    name: 'Pro',
    priceMonthly: 35,
    priceYearly: 350,
    features: ['24/7 Access', 'All Classes Included', 'Personal Trainer (2 sessions)', '5 Guest Passes/Month', 'Sauna & Steam Room'],
    popular: true,
  },
  {
    name: 'Elite',
    priceMonthly: 60,
    priceYearly: 600,
    features: ['Everything in Pro', 'Unlimited PT Sessions', 'Nutrition Plan', 'Priority Support', 'VIP Locker', 'Free Protein Shake Daily'],
    popular: false,
  },
];

export default function Plans() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-primary py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          {/* Header */}
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
              Choose Your Plan
            </span>
          </h1>
          <p className="text-xl text-secondary mb-12">Unlock your fitness journey today</p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-6 mb-16">
            <span className={`text-2xl font-semibold ${!yearly ? 'text-primary' : 'text-secondary'}`}>Monthly</span>
            <button
              onClick={() => setYearly(!yearly)}
              className="relative w-20 h-11 bg-brand-500 rounded-full p-1 transition-all duration-300"
            >
              <div className={`absolute top-1 ${yearly ? 'right-1' : 'left-1'} w-9 h-9 bg-white rounded-full shadow-lg transition-all duration-300`} />
            </button>
            <span className={`text-2xl font-semibold ${yearly ? 'text-primary' : 'text-secondary'}`}>
              Yearly <span className="text-brand-500 font-bold text-sm">Save 20%</span>
            </span>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {plans.map((plan, i) => (
              <div
                key={i}
                style={{
  background: plan.popular 
    ? 'linear-gradient(135deg, #4BC4D9, #3ab0c9)' 
    : 'var(--pricing-bg)',
  color: plan.popular ? 'white' : 'var(--pricing-text)',
  border: plan.popular ? 'none' : `2px solid var(--pricing-border)`,
  boxShadow: plan.popular 
    ? '0 20px 50px rgba(75, 196, 217, 0.5)' 
    : 'var(--pricing-card-shadow)',
}}
                className={`relative rounded-3xl p-10 transition-all duration-500 hover:scale-105 ${
                  plan.popular ? 'ring-4 ring-brand-500/50' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-brand-600 text-white px-8 py-2 rounded-full font-bold text-sm shadow-lg">
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-3xl font-black mb-4">{plan.name}</h3>
                <div className="mb-8">
                  <span className="text-6xl font-black">
                    ${yearly ? plan.priceYearly : plan.priceMonthly}
                  </span>
                  <span className="text-lg opacity-80">/{yearly ? 'year' : 'month'}</span>
                </div>
                <ul className="space-y-4 mb-10 text-left">
                  {plan.features.map((f, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span className="text-brand-400 text-xl">Check</span>
                      <span className={plan.popular ? 'text-white' : ''}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/register"
                  className={`block w-full py-5 rounded-full font-bold text-xl transition-all ${
                    plan.popular
                      ? 'bg-white text-brand-600 hover:bg-gray-100'
                      : 'bg-brand-500 text-white hover:bg-brand-600'
                  } shadow-xl`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

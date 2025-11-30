import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const facilities = [
  { name: 'Cardio Zone', icon: 'Running', desc: '40+ latest treadmills, ellipticals, bikes' },
  { name: 'Strength Area', icon: 'Dumbbell', desc: 'Full Olympic platforms & plate-loaded machines' },
  { name: 'Free Weights', icon: 'Weight', desc: 'Dumbbells up to 80kg · Competition benches' },
  { name: 'Functional Zone', icon: 'Target', desc: 'TRX · Kettlebells · Battle ropes · Turf track' },
  { name: 'Group Classes Studio', icon: 'Music', desc: 'Yoga · HIIT · Spin · Zumba · Boxing' },
  { name: 'Recovery Lounge', icon: 'Heart', desc: 'Sauna · Ice bath · Massage chairs · Stretching area' },
];

const equipmentHighlights = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200',
  'https://images.unsplash.com/photo-1583454110500-d14d608cdc1d?w=1200',
  'https://images.unsplash.com/photo-1581129724998-9d0a5dff2a5e?w=1200',
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1200',
];

export default function Facilities() {
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={equipmentHighlights[0]} alt="Gym" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-6xl md:text-9xl font-black mb-6 drop-shadow-2xl">
            WORLD-CLASS
            <br />
            <span className="text-brand-500">FACILITIES</span>
          </h1>
          <p className="text-2xl md:text-4xl font-bold drop-shadow-lg">
            Train like a pro. Recover like a king.
          </p>
        </div>
      </section>

      {/* FACILITY CARDS */}
      <section className="py-32 px-6 -mt-32 relative z-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {facilities.map((f, i) => (
              <div
                key={i}
                style={{ backgroundColor: 'var(--facility-card-bg)', backdropFilter: 'blur(12px)' }}
                className="group relative rounded-3xl overflow-hidden border border-border-color shadow-2xl transition-all duration-700 hover:scale-105 hover:shadow-brand-500/30"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-brand-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="p-12 text-center">
                  <div className="text-8xl mb-6">{f.icon}</div>
                  <h3 className="text-3xl font-black text-primary mb-4">{f.name}</h3>
                  <p className="text-lg text-secondary leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 px-6 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black text-center mb-20">
            <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
              See It For Yourself
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {equipmentHighlights.map((img, i) => (
              <div key={i} className="group relative overflow-hidden rounded-3xl shadow-2xl">
                <img src={img} alt="Gym equipment" className="w-full h-96 object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                  <p className="text-white text-2xl font-bold">Premium Equipment</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black mb-10">
            Ready to <span className="text-brand-500">Level Up</span>?
          </h2>
          <div className="flex flex-col sm:flex-row gap-8 justify-center">
            <a href="/plans" className="px-16 py-8 bg-brand-500 text-white font-bold text-2xl rounded-full hover:bg-brand-600 hover:shadow-2xl hover:shadow-brand-500/50 transform hover:scale-105 transition-all">
              View Membership Plans
            </a>
            <a href="/contact" className="px-16 py-8 border-4 border-brand-500 text-brand-500 font-bold text-2xl rounded-full hover:bg-brand-500 hover:text-white transition-all">
              Book a Free Tour
            </a>
          </div>
        </div>
      </section>

    </>
  );
}
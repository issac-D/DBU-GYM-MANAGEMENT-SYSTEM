import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import './Instructors.css';

const instructors = [
  { name: 'Alex Rivera', role: 'Strength & Conditioning', specialty: 'Powerlifting · Bodybuilding', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800' },
  { name: 'Sarah Chen', role: 'HIIT & Cardio Expert', specialty: 'CrossFit · Spin · Bootcamp', img: 'https://images.unsplash.com/photo-1571019614255-9f9e5c3b8c3f?w=800' },
  { name: 'Mike Torres', role: 'Yoga & Mobility', specialty: 'Vinyasa · Recovery · Flexibility', img: 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=800' },
  { name: 'Emma Lawson', role: 'Functional Training', specialty: 'Kettlebells · TRX · Calisthenics', img: 'https://images.unsplash.com/photo-1594381898411-72c96c1e4a8c?w=800' },
];

export default function Instructors() {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Navbar />
      <section className="min-h-screen bg-primary py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-black mb-6">
            <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
              Meet Your Trainers
            </span>
          </h1>
          <p className="text-xl text-secondary mb-16 max-w-3xl mx-auto">
            World-class coaches ready to help you crush your goals — from beginners to athletes.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {instructors.map((inst, i) => (
              <div
                key={i}
                onClick={() => setSelected(inst)}
                style={{
                  backgroundColor: 'var(--instructor-card-bg)',
                  boxShadow: 'var(--instructor-card-shadow)',
                }}
                className="group cursor-pointer rounded-3xl overflow-hidden transition-all duration-500 hover:scale-105 hover:shadow-xl"
                style={{ boxShadow: 'var(--instructor-card-shadow)' }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = 'var(--instructor-hover-shadow)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'var(--instructor-card-shadow)'}
              >
                <div className="aspect-w-1 aspect-h-1 overflow-hidden">
                  <img 
                    src={inst.img} 
                    alt={inst.name}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 text-center">
                  <h3 className="text-2xl font-black text-primary mb-2">{inst.name}</h3>
                  <p className="text-brand-500 font-bold text-lg mb-3">{inst.role}</p>
                  <p className="text-secondary text-sm">{inst.specialty}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Simple Modal */}
        {selected && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <div className="relative max-w-4xl w-full bg-primary rounded-3xl overflow-hidden shadow-2xl">
              <button 
                onClick={() => setSelected(null)}
                className="absolute top-6 right-6 z-10 text-white text-4xl hover:text-brand-500 transition"
              >
                ×
              </button>
              <div className="grid md:grid-cols-2">
                <img src={selected.img} alt={selected.name} className="w-full h-full object-cover" />
                <div className="p-12 flex flex-col justify-center">
                  <h2 className="text-5xl font-black text-primary mb-4">{selected.name}</h2>
                  <p className="text-2xl text-brand-500 font-bold mb-6">{selected.role}</p>
                  <p className="text-lg text-secondary mb-8">{selected.specialty}</p>
                  <a href="/contact" className="inline-block px-10 py-5 bg-brand-500 text-white font-bold rounded-full hover:bg-brand-600 transition">
                    Book a Session
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
    </>
  );
}
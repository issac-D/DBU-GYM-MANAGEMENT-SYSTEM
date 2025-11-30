import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const testimonials = [
  { name: 'Yonas A.', year: 'CS 2024', text: 'Dropped 15kg in 4 months. Best gym on campus — no question.', rating: 5 },
  { name: 'Selam T.', year: 'Medicine 2023', text: 'The trainers actually care. Helped me fix my posture and run my first 10K.', rating: 5 },
  { name: 'Dawit K.', year: 'Engineering 2025', text: '24/7 access saved my life during finals week. Clean, modern, and never crowded.', rating: 5 },
];

export default function Contact() {
  return (
    <>
      <Navbar />

      {/* TESTIMONIALS — FIRST & GORGEOUS */}
      <section className="py-32 px-6 overflow-hidden" style={{
                  backgroundColor: 'var(--testimonial-bg)',
                  color: 'var(--testimonial-text)',
                  boxShadow: 'var(--testimonial-shadow)',
                }}>
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-black mb-20">
            <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
              Student Voices
            </span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {testimonials.map((t, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: 'var(--testimonial-bg)',
                  color: 'var(--testimonial-text)',
                  boxShadow: 'var(--testimonial-shadow)',
                }}
                className="relative rounded-3xl p-12 transition-all duration-700 hover:scale-110 hover:z-10"
                onMouseEnter={e => e.currentTarget.style.boxShadow = 'var(--testimonial-hover-shadow)'}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'var(--testimonial-shadow)'}
              >
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-brand-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex justify-center gap-1 mb-8">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className={`text-4xl ${j < t.rating ? 'text-yellow-500' : 'text-gray-300'} drop-shadow-lg`}>★</span>
                  ))}
                </div>
                <p className="text-xl italic leading-relaxed mb-10">"{t.text}"</p>
                <div>
                  <p className="font-black text-2xl" style={{ color: 'var(--testimonial-name)' }}>{t.name}</p>
                  <p className="text-secondary text-lg mt-1">{t.year}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT — NOW COMPACT, SEXY, AND ON-BRAND */}
      <section className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <div 
            className="rounded-3xl p-12 md:p-16 backdrop-blur-2xl border border-border-color shadow-2xl"
            style={{
              backgroundColor: 'var(--contact-form-bg)',
              boxShadow: 'var(--contact-shadow)'
            }}
          >
            <div className="text-center mb-12">
              <h1 className="text-5xl md:text-7xl font-black mb-6">
                <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
                  Let's Talk
                </span>
              </h1>
              <p className="text-xl text-secondary">We reply within hours — promise.</p>
            </div>

            <form className="grid md:grid-cols-2 gap-8">
              <input 
                type="text" placeholder="Full Name" required
                className="px-8 py-6 rounded-2xl bg-[var(--contact-input-bg)] border border-[var(--contact-input-border)] focus:border-brand-500 focus:outline-none transition text-primary placeholder:text-secondary/70 text-lg"
              />
              <input 
                type="email" placeholder="Email Address" required
                className="px-8 py-6 rounded-2xl bg-[var(--contact-input-bg)] border border-[var(--contact-input-border)] focus:border-brand-500 focus:outline-none transition text-primary placeholder:text-secondary/70 text-lg"
              />
              <textarea 
                rows="5" placeholder="Your Message..." required
                className="md:col-span-2 px-8 py-6 rounded-2xl bg-[var(--contact-input-bg)] border border-[var(--contact-input-border)] focus:border-brand-500 focus:outline-none transition text-primary placeholder:text-secondary/70 text-lg resize-none"
              />
              <div className="md:col-span-2 text-center">
                <button 
                  type="submit"
                  className="px-16 py-6 bg-brand-500 text-white font-bold text-2xl rounded-2xl hover:bg-brand-600 hover:shadow-2xl hover:shadow-brand-500/40 transform hover:scale-105 transition-all duration-300"
                >
                  Send Message
                </button>
              </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-12 border-t border-border-color">
              <div className="text-center">
                <p className="text-5xl mb-4">Email</p>
                <p className="text-2xl text-brand-500 font-bold">gym@dbu.edu.et</p>
              </div>
              <div className="text-center">
                <p className="text-5xl mb-4">Phone</p>
                <p className="text-2xl text-brand-500 font-bold">+251 911 234 567</p>
              </div>
              <div className="text-center">
                <p className="text-5xl mb-4">Location</p>
                <p className="text-2xl text-brand-500 font-bold">DBU Main Campus</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
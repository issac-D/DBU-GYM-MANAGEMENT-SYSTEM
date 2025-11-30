import './Hero.css';

const features = [
  { title: 'Expert Trainers', desc: 'Certified professionals guide you' },
  { title: 'Modern Equipment', desc: 'Latest machines & free weights' },
  { title: '24/7 Access', desc: 'Train anytime that fits your schedule' },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary">
      {/* Animated gradient background */}
      <div className="absolute inset-0 hero-bg" />

      {/* Floating particles */}
      <div className="absolute inset-0">
        <div className="particle particle-1" />
        <div className="particle particle-2" />
        <div className="particle particle-3" />
        <div className="particle particle-4" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        {/* Main headline */}
        <div className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight">
          <span className="bg-gradient-to-r from-brand-500 via-brand-600 to-brand-700 bg-clip-text text-transparent">
            TRAIN LIKE A
          </span>
          <br />
          <span className="text-primary">CHAMPION</span>
        </div>

        <div className="mt-6 text-xl md:text-2xl text-secondary max-w-3xl mx-auto">
          Join DBU Gym — the ultimate fitness destination for students, staff, and champions.
        </div>

        {/* CTA Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="/plans"
            className="px-10 py-5 bg-brand-500 text-white font-bold text-xl rounded-full shadow-2xl hover:shadow-brand-500/60 hover:bg-brand-600 transform hover:scale-105 transition-all duration-300"
          >
            View Plans
          </a>
          <a
            href="/register"
            className="px-10 py-5 border-3 border-brand-500 text-brand-500 font-bold text-xl rounded-full hover:bg-brand-500 hover:text-white transition-all duration-300"
          >
            Join Now Free
          </a>
        </div>

        {/* Feature cards */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-secondary/50 backdrop-blur-sm border border-border-color rounded-2xl p-8 hover:bg-secondary/80 transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-primary mb-3">{f.title}</h3>
              <p className="text-secondary">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <svg className="w-8 h-8 text-brand-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
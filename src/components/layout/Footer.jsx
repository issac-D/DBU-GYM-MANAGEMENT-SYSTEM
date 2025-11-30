import Navbar from './Navbar';

export default function Footer() {
  return (
    <footer className="bg-[var(--footer-bg)] border-t border-border-color" style={{ backgroundColor: 'var(--footer-bg)' }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo + About */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-brand-500 rounded-full flex items-center justify-center text-white font-black text-xl">
                DG
              </div>
              <h3 className="text-2xl font-black bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
                DBU GYM
              </h3>
            </div>
            <p className="text-[var(--footer-text)] leading-relaxed">
              Your university's premier fitness center. Train hard. Study harder.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold text-primary mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Plans', 'Instructors', 'Contact'].map(link => (
                <li key={link}>
                  <a href={`/${link.toLowerCase() === 'home' ? '' : link.toLowerCase()}`}
                     className="text-[var(--footer-text)] hover:text-[var(--footer-link-hover)] transition">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-xl font-bold text-primary mb-6">Gym Hours</h4>
            <ul className="space-y-2 text-[var(--footer-text)]">
              <li>Monday – Friday: <span className="text-primary font-semibold">5:00 AM – 11:00 PM</span></li>
              <li>Saturday – Sunday: <span className="text-primary font-semibold">7:00 AM – 9:00 PM</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-bold text-primary mb-6">Get in Touch</h4>
            <p className="text-[var(--footer-text)]">gym@dbu.edu.et</p>
            <p className="text-[var(--footer-text)]">+251 911 234 567</p>
            <div className="flex space-x-4 mt-6">
              {['facebook', 'instagram', 'twitter'].map(s => (
                <a key={s} href="#" className="w-10 h-10 bg-brand-500/20 rounded-full flex items-center justify-center hover:bg-brand-500 hover:text-white transition">
                  <span className="text-lg">{s[0].toUpperCase()}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border-color text-center text-[var(--footer-text)]">
          © 2025 DBU Gym Management. Built with passion by students, for students.
        </div>
      </div>
    </footer>
  );
}
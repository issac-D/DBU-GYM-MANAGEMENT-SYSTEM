import { useState } from 'react';
import ThemeToggle from '../ui/ThemeToggle';
import './Navbar.css';
import AuthModal from '../auth/AuthModal';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const links = [
    { name: 'Home', href: '/' },
    { name: 'Plans', href: '/plans' },
    { name: 'Instructors', href: '/instructors' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-xl border-b border-border-color shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* LOGO — PERFECT IN LIGHT & DARK */}
          <a href="/" className="flex items-center space-x-4">
            <div className="relative">
              {/* Dynamic glow that works in both modes */}
              <div className="absolute inset-0 bg-brand-500 rounded-full blur-xl opacity-60 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative w-12 h-12 bg-brand-500 rounded-full flex items-center justify-center text-white font-black text-xl shadow-2xl ring-4 ring-brand-500/30" style={{ color: 'var(--nav-text)' }}>
                DG
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-black bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
                DBU GYM
              </h1>
              <p className="text-xs font-medium text-secondary tracking-widest">Fitness Center</p>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10">
            {links.map(link => (
              <a
                key={link.name}
                href={link.href}
                className="text-nav-foreground font-semibold hover:text-brand-500 transition transform hover:scale-110 active:scale-95"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <ThemeToggle />

            {/* LOGIN BUTTON — PERFECT IN BOTH MODES */}
            <button
  onClick={() => setAuthOpen(true)}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="hidden md:block px-7 py-3.5 bg-brand-500 text-white font-bold rounded-full shadow-2xl hover:bg-black transition-all duration-300 "
>
  Login / Register
</button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 text-nav-foreground"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d={mobileOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-primary/98 backdrop-blur-xl border-t border-border-color">
          <div className="px-6 py-8 space-y-6">
            {links.map(link => (
              <a key={link.name} href={link.href} onClick={() => setMobileOpen(false)}
                 className="block text-2xl font-medium text-nav-foreground hover:text-brand-500">
                {link.name}
              </a>
            ))}
            <a href="/login" className="block text-center py-4 bg-brand-500 text-white font-bold rounded-xl shadow-xl">
              Login
            </a>
          </div>
        </div>
      )}
      <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
    </nav>
  );
}
import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';

export default function AuthModal({ isOpen, onClose }) {
  const [isLogin, setIsLogin] = useState(true);
  const { theme } = useTheme();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div 
        className="relative w-full max-w-md rounded-3xl p-10 shadow-2xl backdrop-blur-xl border border-border-color"
        style={{
          backgroundColor: 'var(--modal-bg)',
          boxShadow: 'var(--modal-shadow)'
        }}
      >
        {/* Close button */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-3xl text-secondary hover:text-brand-500 transition"
        >
          ×
        </button>

        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-black text-center mb-10">
          <span className="bg-gradient-to-r from-brand-500 to-brand-700 bg-clip-text text-transparent">
            {isLogin ? 'Welcome Back' : 'Join DBU Gym'}
          </span>
        </h2>

        <form className="space-y-6">
          {!isLogin && (
            <input 
              type="text" 
              placeholder="Full Name" 
              required
              className="w-full px-6 py-5 rounded-2xl border text-primary placeholder:text-secondary/70 text-lg transition focus:border-brand-500 focus:outline-none"
              style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}
            />
          )}
          
          <input 
            type="email" 
            placeholder="University Email" 
            required
            className="w-full px-6 py-5 rounded-2xl border text-primary placeholder:text-secondary/70 text-lg transition focus:border-brand-500 focus:outline-none"
            style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}
          />
          
          <input 
            type="password" 
            placeholder="Password" 
            required
            className="w-full px-6 py-5 rounded-2xl border text-primary placeholder:text-secondary/70 text-lg transition focus:border-brand-500 focus:outline-none"
            style={{ backgroundColor: 'var(--input-bg)', borderColor: 'var(--input-border)' }}
          />

          <button 
            type="submit"
            className="w-full py-6 bg-brand-500 text-white font-bold text-xl rounded-2xl hover:bg-brand-600 hover:shadow-2xl hover:shadow-brand-500/40 transform hover:scale-105 transition-all duration-300"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center mt-8 text-secondary">
          {isLogin ? "Don't have an account? " : "Already a member? "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="font-bold text-brand-500 hover:underline"
          >
            {isLogin ? 'Register' : 'Login'}
          </button>
        </p>

        {/* Social login (optional future) */}
        <div className="mt-10 pt-8 border-t border-border-color text-center">
          <p className="text-secondary mb-4">Or continue with</p>
          <button className="px-10 py-4 border-2 border-brand-500 text-brand-500 font-bold rounded-full hover:bg-brand-500 hover:text-white transition">
            DBU Student ID Login
          </button>
        </div>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Aposte Agora', path: '/jogos' },
    { name: 'Sobre', path: '/sobre' },
    { name: 'Contato', path: '/contato' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed w-full z-50 glass-panel border-b border-white/5 shadow-lg shadow-black/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-28"> {/* Increased height from h-24 to h-28 */}
          
          {/* Logo Area */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-4 group"> {/* Increased gap */}
              <div className="relative">
                <div className="absolute inset-0 bg-brand-orange blur-lg opacity-20 group-hover:opacity-40 transition-opacity rounded-full"></div>
                {/* Image Logo */}
                <img 
                  src="https://i.ibb.co/chgCvQ5d/Whats-App-Image-2025-11-21-at-22-31-32.jpg" 
                  alt="5K Loterias Logo" 
                  className="relative z-10 h-20 w-auto object-contain transform group-hover:scale-105 transition-transform duration-300 rounded-xl shadow-lg border border-white/10" 
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-black text-3xl leading-none tracking-tight">
                  <span className="text-brand-orange">5K</span> LOTERIAS
                </span>
                <span className="text-slate-400 text-xs font-bold tracking-[0.3em] uppercase mt-1 group-hover:text-brand-accent transition-colors">
                  Aposte & Ganhe
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-6 py-3 rounded-full text-base font-semibold transition-all duration-300 ${
                    isActive(link.path)
                      ? 'text-white bg-gradient-to-r from-brand-orange to-orange-600 shadow-lg shadow-orange-500/20'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 focus:outline-none transition-colors"
            >
              <span className="sr-only">Abrir menu</span>
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-t border-white/5 animate-in slide-in-from-top-4 duration-200">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-lg font-medium transition-all ${
                  isActive(link.path)
                    ? 'text-white bg-gradient-to-r from-brand-orange to-orange-600 shadow-md'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
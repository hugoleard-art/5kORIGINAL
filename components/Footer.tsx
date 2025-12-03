import React from 'react';
import { Facebook, Instagram, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
               <img 
                  src="https://i.ibb.co/chgCvQ5d/Whats-App-Image-2025-11-21-at-22-31-32.jpg" 
                  alt="5K Loterias" 
                  className="h-10 w-auto rounded-md border border-white/10"
               />
              <span className="text-xl font-bold text-white">LOTERIAS</span>
            </div>
            <p className="text-slate-400 text-sm max-w-xs">
              Sua casa de apostas de confiança. Bolões exclusivos e atendimento de primeira.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-slate-400 hover:text-brand-orange transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-slate-400 hover:text-brand-orange transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Acesso Rápido</h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#/" className="hover:text-white">Início</a></li>
              <li><a href="#/jogos" className="hover:text-white">Aposte Agora</a></li>
              <li><a href="#/sobre" className="hover:text-white">Quem Somos</a></li>
              <li><a href="#/contato" className="hover:text-white">Fale Conosco</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-orange mt-0.5" />
                <span>Rua da Sorte, 777<br />Centro, São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-orange" />
                <span>(11) 99999-8888</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} 5K Loterias. Todos os direitos reservados.</p>
          <p className="mt-2 md:mt-0">Desenvolvido com tecnologia de ponta.</p>
        </div>
      </div>
    </footer>
  );
};
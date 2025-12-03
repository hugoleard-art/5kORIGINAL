import React, { useState } from 'react';
import { Button } from '../components/Button';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Fale Conosco</h1>
          <p className="text-slate-400">Estamos prontos para atender você.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="glass-panel p-8 rounded-2xl">
            <h2 className="text-2xl font-bold text-white mb-6">Envie uma mensagem</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Nome</label>
                  <input type="text" required className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-orange outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Telefone</label>
                  <input type="tel" required className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-orange outline-none" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Assunto</label>
                <select className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-orange outline-none">
                  <option>Bolões</option>
                  <option>Dúvidas sobre jogos</option>
                  <option>Prêmios</option>
                  <option>Outros</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Mensagem</label>
                <textarea rows={4} required className="w-full bg-slate-900/50 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-brand-orange outline-none"></textarea>
              </div>
              <Button type="submit" fullWidth disabled={submitted}>
                {submitted ? 'Mensagem Enviada!' : 'Enviar Mensagem'}
              </Button>
            </form>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div className="glass-panel p-8 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-6">Informações de Contato</h3>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 text-slate-300">
                  <div className="p-3 rounded-lg bg-slate-800 text-brand-orange">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Endereço</strong>
                    Rua da Sorte, 777 - Centro<br />São Paulo - SP, 01000-000
                  </div>
                </li>
                <li className="flex items-start gap-4 text-slate-300">
                  <div className="p-3 rounded-lg bg-slate-800 text-brand-orange">
                    <Phone size={24} />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Telefone / WhatsApp</strong>
                    (11) 99999-8888
                  </div>
                </li>
                <li className="flex items-start gap-4 text-slate-300">
                  <div className="p-3 rounded-lg bg-slate-800 text-brand-orange">
                    <Mail size={24} />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">E-mail</strong>
                    contato@5kloterias.com.br
                  </div>
                </li>
                 <li className="flex items-start gap-4 text-slate-300">
                  <div className="p-3 rounded-lg bg-slate-800 text-brand-orange">
                    <Clock size={24} />
                  </div>
                  <div>
                    <strong className="block text-white mb-1">Horário de Funcionamento</strong>
                    Seg a Sex: 08h às 19h<br/>
                    Sáb: 08h às 14h
                  </div>
                </li>
              </ul>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 rounded-2xl overflow-hidden bg-slate-800 border border-slate-700 relative flex items-center justify-center">
              <div className="absolute inset-0 opacity-50 bg-[url('https://picsum.photos/800/400?grayscale')] bg-cover bg-center"></div>
              <Button variant="secondary" className="relative z-10 flex items-center gap-2">
                <MapPin size={18} /> Ver no Google Maps
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
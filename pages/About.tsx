import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4">Sobre a 5K Loterias</h1>
          <p className="text-slate-400 text-lg">Tradição, sorte e compromisso com você.</p>
        </div>

        <div className="glass-panel rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">Nossa História</h2>
          <div className="space-y-4 text-slate-300 leading-relaxed">
            <p>
              A 5K Loterias nasceu com o objetivo de oferecer um serviço lotérico de excelência, unindo a tradição dos jogos oficiais com a modernidade e conforto que nossos clientes merecem.
            </p>
            <p>
              Com anos de atuação no mercado, nos tornamos referência em bolões estratégicos, aumentando as chances de nossos clientes realizarem seus sonhos. Nossa equipe é treinada para oferecer o melhor atendimento, seja presencialmente ou através de nossos canais digitais.
            </p>
            <p>
              Acreditamos que a sorte acompanha quem está preparado. Por isso, oferecemos informações claras, resultados rápidos e total transparência em todos os nossos processos.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-slate-800/50 border border-slate-700">
            <h3 className="text-xl font-bold text-white mb-6">Por que escolher a 5K?</h3>
            <ul className="space-y-4">
              {[
                'Segurança total em suas apostas',
                'Bolões matematicamente elaborados',
                'Atendimento ágil via WhatsApp',
                'Pagamento rápido de prêmios',
                'Ambiente moderno e seguro'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center gap-3 text-slate-300">
                  <CheckCircle2 className="text-brand-orange" size={20} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="relative rounded-2xl overflow-hidden h-full min-h-[300px]">
             {/* Abstract visual representation of the shop */}
             <div className="absolute inset-0 bg-gradient-to-br from-brand-blue to-slate-900 flex items-center justify-center p-8 text-center">
                <div>
                   <span className="text-6xl font-bold text-white/20">5K</span>
                   <p className="mt-4 text-white font-medium">Venha nos visitar e faça sua aposta!</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};
import React from 'react';
import { useApp } from '../App';
import { GameCard } from '../components/GameCard';
import { Button } from '../components/Button';
import { ArrowRight, Star, Trophy, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BackgroundEffects } from '../components/BackgroundEffects';
import { ExclusiveSection } from '../components/ExclusiveSection';

export const Home: React.FC = () => {
  const { games, exclusiveBets } = useApp();

  return (
    <div className="min-h-screen relative overflow-hidden bg-[#020617]">
      {/* AI Style Background Image - Fluid 3D Blue & Gold (Lottery Theme) */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            // High-quality abstract 3D fluid art matching brand colors (Blue + Orange/Gold)
            backgroundImage: "url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop')"
          }}
        />
        {/* Dark Overlays for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/90 via-[#020617]/70 to-[#020617]/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/30 via-transparent to-[#020617] h-full" />
      </div>

      <BackgroundEffects />
      
      {/* Hero Section */}
      <section className="relative pt-44 pb-20 lg:pt-60 lg:pb-32 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          <div className="max-w-4xl">
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 border border-white/10 backdrop-blur-md mb-8 animate-fade-in-up hover:bg-white/20 transition-colors cursor-default shadow-lg shadow-black/20">
              <Star className="text-brand-orange w-4 h-4 fill-brand-orange animate-pulse" />
              <span className="text-sm font-semibold text-white tracking-wide shadow-black drop-shadow-md">A lotérica nº 1 do Brasil</span>
            </div>
            
            {/* Main Headline */}
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 tracking-tighter leading-[1.1] drop-shadow-2xl">
              Você aposta, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange via-orange-300 to-yellow-400 animate-shimmer bg-[length:200%_auto]">
                sua vida muda.
              </span>
            </h1>
            
            {/* Subtitle */}
            <p className="text-lg md:text-2xl text-slate-200 mb-12 max-w-2xl font-light leading-relaxed drop-shadow-lg text-shadow-sm">
              A plataforma mais segura para seus jogos oficiais. Prêmios milionários e bolões exclusivos esperam por você.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <Link to="/jogos" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto h-16 text-lg px-10 shadow-brand-orange/30 shadow-2xl hover:shadow-brand-orange/50 transition-all hover:-translate-y-1">
                  Apostar Agora
                </Button>
              </Link>
              <Link to="/contato" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-16 text-lg px-10 border-white/30 text-white hover:bg-white/10 backdrop-blur-md hover:border-white">
                  Fale Conosco
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: Exclusive Bets Section */}
      <ExclusiveSection items={exclusiveBets} />

      {/* Aposte Agora Grid */}
      <section className="py-16 relative z-10">
        {/* Subtle separator */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
               <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">Outros Jogos</h2>
               <p className="text-slate-400 font-light">Loterias oficiais e muito mais.</p>
            </div>
            <Link to="/jogos" className="hidden md:flex items-center gap-2 text-brand-orange hover:text-white font-medium transition-colors px-4 py-2 rounded-lg hover:bg-brand-orange/10">
              Ver todos <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 lg:gap-6">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>

          <div className="mt-16 text-center">
             <Link to="/jogos">
                <Button variant="secondary" className="min-w-[200px] glass-panel border-white/10 hover:bg-brand-blue/80 py-4">
                   Ver todos os jogos disponíveis
                </Button>
             </Link>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 relative z-10 bg-[#020617]/80 backdrop-blur-lg border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-brand-blue/30 transition-all hover:bg-white/[0.05] group relative overflow-hidden">
               <div className="absolute inset-0 bg-gradient-to-br from-brand-blue/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-16 h-16 bg-brand-blue/20 rounded-2xl flex items-center justify-center mb-6 text-brand-blue group-hover:scale-110 transition-transform relative z-10 border border-brand-blue/20">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 relative z-10">100% Seguro</h3>
              <p className="text-slate-400 leading-relaxed relative z-10">Seus jogos são processados com tecnologia de ponta e garantia de segurança.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-brand-orange/30 transition-all hover:bg-white/[0.05] group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-orange/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-16 h-16 bg-brand-orange/20 rounded-2xl flex items-center justify-center mb-6 text-brand-orange group-hover:scale-110 transition-transform relative z-10 border border-brand-orange/20">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 relative z-10">Pagamento Flash</h3>
              <p className="text-slate-400 leading-relaxed relative z-10">Receba seus prêmios com agilidade e total transparência direto na sua conta.</p>
            </div>

            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-purple-500/30 transition-all hover:bg-white/[0.05] group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mb-6 text-purple-400 group-hover:scale-110 transition-transform relative z-10 border border-purple-500/20">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3 relative z-10">Bolões Premium</h3>
              <p className="text-slate-400 leading-relaxed relative z-10">Aumente suas chances participando dos nossos grupos exclusivos de apostas.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
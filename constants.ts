import { Game, Banner, ExclusiveBet } from './types';

export const EXCLUSIVE_BETS: ExclusiveBet[] = [
  {
    id: 'ex-1',
    title: '5K Loterias Shop',
    subtitle: 'Acesse nossa loja exclusiva',
    // Placeholder image - Luxury abstract
    imageUrl: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?q=80&w=1600&auto=format&fit=crop', 
    link: 'https://5kloterias.stoqui.shop',
    accentColor: 'from-blue-600 to-indigo-500'
  },
  {
    id: 'ex-2',
    title: 'Bolões Especiais',
    subtitle: 'Chances multiplicadas',
    // Placeholder image - Casino/Betting vibe
    imageUrl: 'https://images.unsplash.com/photo-1518133910546-b6c2fb7d79e3?q=80&w=1600&auto=format&fit=crop',
    link: 'https://dzxrq8-wa.myshopify.com/products/mega-sena?utm_campaign=share_orders&utm_content=android&utm_medium=product-links',
    accentColor: 'from-orange-500 to-amber-500'
  }
];

export const INITIAL_GAMES: Game[] = [
  {
    id: 'mega-sena',
    name: 'Mega-Sena',
    color: 'text-emerald-400',
    bgColor: 'bg-emerald-600',
    description: 'A queridinha do Brasil. Prêmios milionários.',
    prize: 'R$ 35.000.000,00',
    betUrl: 'https://meucatalogo.app/supersena'
  },
  {
    id: 'lotofacil',
    name: 'Lotofácil',
    color: 'text-purple-400',
    bgColor: 'bg-purple-600',
    description: 'Mais fácil de ganhar.',
    prize: 'R$ 1.700.000,00',
    betUrl: 'https://meucatalogo.app/lfbr'
  },
  {
    id: 'quina',
    name: 'Quina',
    color: 'text-blue-400',
    bgColor: 'bg-blue-600',
    description: 'Aposte 5 números e ganhe.',
    prize: 'R$ 8.500.000,00',
    betUrl: 'https://meucatalogo.app/superquina'
  },
  {
    id: 'milionaria',
    name: '+ Milionária',
    color: 'text-teal-300',
    bgColor: 'bg-teal-600',
    description: 'Mais chances, mais prêmios.',
    prize: 'R$ 10.000.000,00',
    betUrl: 'https://meucatalogo.app/mml'
  },
  {
    id: 'timemania',
    name: 'Timemania',
    color: 'text-yellow-400',
    bgColor: 'bg-yellow-500',
    description: 'Aposte no seu time do coração.',
    prize: 'R$ 5.100.000,00',
    betUrl: 'https://meucatalogo.app/timemania'
  },
  {
    id: 'dia-de-sorte',
    name: 'Dia de Sorte',
    color: 'text-amber-400',
    bgColor: 'bg-amber-600',
    description: 'O seu dia de sorte chegou.',
    prize: 'R$ 450.000,00',
    betUrl: 'https://meucatalogo.app/supersorte'
  },
  {
    id: 'dupla-sena',
    name: 'Dupla Sena',
    color: 'text-rose-400',
    bgColor: 'bg-rose-600',
    description: 'Duas chances de ganhar.',
    prize: 'R$ 2.500.000,00',
    betUrl: 'https://meucatalogo.app/duplasena'
  }
];

export const INITIAL_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    title: 'Aposte sem sair de casa!',
    subtitle: 'Faça seu jogo via WhatsApp com a 5K Loterias.',
    imageUrl: 'https://picsum.photos/1200/400?grayscale',
    ctaText: 'Apostar Agora',
    ctaLink: '/jogos'
  }
];
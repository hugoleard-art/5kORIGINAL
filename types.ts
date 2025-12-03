export interface Game {
  id: string;
  name: string;
  color: string; // Tailwind class for text
  bgColor: string; // Tailwind class for background/buttons
  description: string;
  prize: string;
  betUrl: string;
}

export interface ExclusiveBet {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  link: string;
  accentColor: string; // from-color to-color for gradients
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText: string;
  ctaLink: string;
}

export interface AppContextType {
  games: Game[];
  banners: Banner[];
  exclusiveBets: ExclusiveBet[];
  updateBanner: (id: string, newBanner: Partial<Banner>) => void;
}
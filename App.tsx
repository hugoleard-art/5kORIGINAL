import React, { createContext, useContext, useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Games } from './pages/Games';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AppContextType, Game, Banner, ExclusiveBet } from './types';
import { INITIAL_GAMES, INITIAL_BANNERS, EXCLUSIVE_BETS } from './constants';

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

const App: React.FC = () => {
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [banners, setBanners] = useState<Banner[]>(INITIAL_BANNERS);
  const [exclusiveBets] = useState<ExclusiveBet[]>(EXCLUSIVE_BETS);

  const updateBanner = (id: string, newBanner: Partial<Banner>) => {
    setBanners(prevBanners => prevBanners.map(banner => 
      banner.id === id ? { ...banner, ...newBanner } : banner
    ));
  };

  return (
    <AppContext.Provider value={{ games, banners, exclusiveBets, updateBanner }}>
      <Router>
        <div className="flex flex-col min-h-screen bg-brand-dark text-slate-100 font-sans selection:bg-brand-orange selection:text-white">
          <Navbar />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/jogos" element={<Games />} />
              <Route path="/sobre" element={<About />} />
              <Route path="/contato" element={<Contact />} />
            </Routes>
          </main>
          
          <Footer />
          <WhatsAppButton />
        </div>
      </Router>
    </AppContext.Provider>
  );
};

export default App;
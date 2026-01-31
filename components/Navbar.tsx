
import React from 'react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-8">
          {/* Logo */}
          <div 
            className="flex items-center gap-2 shrink-0 cursor-pointer"
            onClick={() => onNavigate('home')}
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-xl">landscape</span>
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">GearSwap</h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-primary transition-colors">
                <span className="material-symbols-outlined">search</span>
              </div>
              <input 
                className="block w-full pl-10 pr-3 py-2 border-none bg-slate-100 dark:bg-slate-800 rounded-xl leading-5 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 sm:text-sm transition-all" 
                placeholder="Search for bikes, tents, skis..." 
                type="text"
              />
            </div>
          </div>

          {/* Right Nav Actions */}
          <div className="flex items-center gap-4">
            <nav className="hidden lg:flex items-center gap-6 mr-4">
              <button 
                onClick={() => onNavigate('home')}
                className={`text-sm font-semibold transition-colors ${currentPage === 'home' ? 'text-primary' : 'hover:text-primary'}`}
              >
                Browse
              </button>
              <button 
                onClick={() => onNavigate('messages')}
                className={`text-sm font-semibold transition-colors ${currentPage === 'messages' ? 'text-primary' : 'hover:text-primary'}`}
              >
                Messages
              </button>
            </nav>
            <button 
              onClick={() => onNavigate('create')}
              className="flex items-center justify-center bg-primary hover:bg-primary/90 text-white px-5 py-2 rounded-xl text-sm font-bold shadow-sm transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Sell Gear
            </button>
            <button 
              onClick={() => onNavigate('login')}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
            >
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;


import React from 'react';
import { CATEGORIES, MOCK_LISTINGS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Category } from '../types';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [activeCategory, setActiveCategory] = React.useState<Category>('All Gear');

  const filteredListings = activeCategory === 'All Gear' 
    ? MOCK_LISTINGS 
    : MOCK_LISTINGS.filter(l => l.category === activeCategory);

  return (
    <main className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-[2rem] bg-slate-900 aspect-[21/9] md:aspect-[3/1]">
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ 
                backgroundImage: `linear-gradient(to right, rgba(16, 24, 34, 0.9), rgba(16, 24, 34, 0.2)), url("https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?q=80&w=2070&auto=format&fit=crop")`
              }}
            ></div>
            <div className="relative h-full flex flex-col justify-center px-8 md:px-16 max-w-2xl">
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                Swap your gear, find your next adventure.
              </h2>
              <p className="text-slate-300 text-lg md:text-xl mb-8">
                The most trusted peer-to-peer marketplace for outdoor and sports equipment.
              </p>
              <div className="flex gap-4">
                <button className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-primary/20">
                  Get Started
                </button>
                <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white px-8 py-3 rounded-xl font-bold border border-white/20 transition-all">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActiveCategory(cat.name)}
              className={`flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl px-5 font-medium transition-all ${
                activeCategory === cat.name 
                ? 'bg-primary text-white shadow-sm' 
                : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-50'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      {/* Product Listing Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {activeCategory === 'All Gear' ? 'Recent Listings' : `${activeCategory} Listings`}
          </h2>
          <a className="text-primary font-semibold text-sm hover:underline" href="#">View all</a>
        </div>
        
        {filteredListings.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredListings.map((listing) => (
              <ProductCard key={listing.id} listing={listing as any} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
            <p className="text-slate-500">No listings found in this category yet.</p>
          </div>
        )}
      </section>
    </main>
  );
};

export default HomePage;

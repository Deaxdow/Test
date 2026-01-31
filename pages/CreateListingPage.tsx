
import React, { useState } from 'react';
import { optimizeDescription, suggestPrice } from '../services/geminiService';

interface CreateListingPageProps {
  onNavigate: (page: string) => void;
}

const CreateListingPage: React.FC<CreateListingPageProps> = ({ onNavigate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('Biking');
  const [condition, setCondition] = useState('Good');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [priceSuggestion, setPriceSuggestion] = useState<string | null>(null);

  const handleOptimize = async () => {
    if (!title || !description) return;
    setIsOptimizing(true);
    const betterDesc = await optimizeDescription(title, description);
    setDescription(betterDesc);
    setIsOptimizing(false);
  };

  const handlePriceSuggestion = async () => {
    if (!title) return;
    const suggestion = await suggestPrice(title, condition);
    setPriceSuggestion(suggestion);
  };

  return (
    <main className="flex flex-1 justify-center py-8 animate-in slide-in-from-bottom duration-500">
      <div className="max-w-[800px] flex-1 px-4">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap gap-2 py-4 items-center">
          <button onClick={() => onNavigate('home')} className="text-[#617289] dark:text-gray-400 text-sm font-medium hover:text-primary">Marketplace</button>
          <span className="material-symbols-outlined text-sm text-[#617289]">chevron_right</span>
          <span className="text-[#111418] dark:text-white text-sm font-semibold">Create New Listing</span>
        </nav>

        {/* Heading */}
        <div className="flex flex-col gap-2 py-6">
          <h1 className="text-4xl font-black text-slate-900 dark:text-white">Create New Listing</h1>
          <p className="text-slate-500">Fill in the details below to get your gear in front of buyers</p>
        </div>

        {/* Form Container */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="p-6 md:p-8 space-y-8">
            {/* Media Upload */}
            <section>
              <h3 className="text-lg font-bold mb-4">Photos</h3>
              <div className="flex flex-col items-center gap-6 rounded-xl border-2 border-dashed border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-6 py-14 hover:border-primary transition-colors cursor-pointer group">
                <div className="flex flex-col items-center gap-3">
                  <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-3xl">cloud_upload</span>
                  </div>
                  <p className="text-lg font-bold">Upload Photos</p>
                  <p className="text-slate-500 text-sm">JPG or PNG, up to 10 photos.</p>
                </div>
                <button className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-6 py-2 rounded-xl text-sm font-bold shadow-sm">
                  Select Files
                </button>
              </div>
            </section>

            <hr className="border-slate-100 dark:border-slate-800" />

            {/* Listing Details */}
            <section className="space-y-6">
              <h3 className="text-lg font-bold">Listing Details</h3>
              
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold">Listing Title</label>
                <input 
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800 h-14 px-4 focus:ring-primary focus:border-primary" 
                  placeholder="e.g. Specialized Stumpjumper Mountain Bike (2022)" 
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Category</label>
                  <select 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800 h-14 px-4"
                  >
                    <option>Biking</option>
                    <option>Camping</option>
                    <option>Snow Sports</option>
                    <option>Water Sports</option>
                    <option>Climbing</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-semibold">Condition</label>
                  <select 
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="w-full rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800 h-14 px-4"
                  >
                    <option>New with tags</option>
                    <option>Like New</option>
                    <option>Excellent</option>
                    <option>Good</option>
                    <option>Fair</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2 relative">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold">Description</label>
                  <button 
                    onClick={handleOptimize}
                    disabled={isOptimizing || !title || !description}
                    className="text-primary text-xs font-bold flex items-center gap-1 hover:bg-primary/10 px-2 py-1 rounded transition-colors disabled:opacity-50"
                  >
                    <span className="material-symbols-outlined text-[16px]">magic_button</span>
                    {isOptimizing ? 'Optimizing...' : 'AI Enhance'}
                  </button>
                </div>
                <textarea 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800 min-h-[160px] p-4 focus:ring-primary focus:border-primary" 
                  placeholder="Describe condition, usage, and defects..."
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-semibold">Price</label>
                  <button 
                    onClick={handlePriceSuggestion}
                    className="text-primary text-xs font-bold flex items-center gap-1 hover:bg-primary/10 px-2 py-1 rounded transition-colors"
                  >
                    <span className="material-symbols-outlined text-[16px]">attach_money</span>
                    Suggest Price
                  </button>
                </div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                  <input 
                    type="number" 
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800 h-14 pl-8 pr-4 focus:ring-primary focus:border-primary" 
                    placeholder="0.00" 
                  />
                </div>
                {priceSuggestion && (
                  <p className="text-xs text-price-green font-medium mt-1">AI Suggestion: {priceSuggestion}</p>
                )}
              </div>
            </section>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 p-6 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <input type="checkbox" className="rounded text-primary focus:ring-primary" id="terms" />
              <label htmlFor="terms" className="text-sm text-slate-500">I agree to the Terms of Service</label>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <button className="flex-1 md:flex-none px-6 py-3 font-bold text-slate-500 hover:text-slate-900 transition-colors">Save Draft</button>
              <button className="flex-1 md:flex-none bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
                Create Listing
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CreateListingPage;

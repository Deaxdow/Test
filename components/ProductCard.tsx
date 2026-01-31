
import React from 'react';
import { Listing } from '../types';

interface ProductCardProps {
  listing: Listing;
}

const ProductCard: React.FC<ProductCardProps> = ({ listing }) => {
  const timeAgo = (dateStr: string) => {
    const seconds = Math.floor((new Date().getTime() - new Date(dateStr).getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + "y ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + "m ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + "d ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + "h ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + "m ago";
    return Math.floor(seconds) + "s ago";
  };

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <div 
          className="w-full h-full bg-center bg-no-repeat bg-cover transition-transform duration-500 group-hover:scale-110" 
          style={{ backgroundImage: `url("${listing.photo}")` }}
        />
        <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm p-1.5 rounded-full shadow-md text-slate-600 hover:text-red-500 transition-colors cursor-pointer">
          <span className="material-symbols-outlined text-[20px]">favorite</span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="font-bold text-slate-900 dark:text-white text-lg truncate group-hover:text-primary transition-colors">
            {listing.title}
          </h3>
          <span className="text-price-green font-bold text-lg shrink-0">${listing.price}</span>
        </div>
        <p className="text-slate-500 text-sm mb-3">{listing.condition} • {listing.location}</p>
        <div className="flex items-center gap-1 text-slate-400 text-xs">
          <span className="material-symbols-outlined text-[14px]">schedule</span>
          <span>Listed {timeAgo(listing.createdAt)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;


import React from 'react';

interface LoginPageProps {
  onNavigate: (page: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
  return (
    <main className="flex-1 flex items-center justify-center p-6 relative animate-in zoom-in duration-300">
      <div className="absolute inset-0 z-0 opacity-5 pointer-events-none overflow-hidden">
        <div className="absolute top-10 right-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
      </div>
      
      <div className="w-full max-w-[480px] z-10">
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <div 
            className="h-48 w-full bg-center bg-no-repeat bg-cover" 
            style={{ backgroundImage: `url("https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070&auto=format&fit=crop")` }}
          >
            <div className="w-full h-full bg-black/40 flex flex-col justify-end p-8">
              <h1 className="text-white text-2xl font-bold">Welcome back, Gearhead!</h1>
              <p className="text-white/80 text-sm">Log in to find your next adventure equipment.</p>
            </div>
          </div>

          <div className="p-8">
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); onNavigate('home'); }}>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium">Email Address</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">mail</span>
                  <input 
                    className="w-full rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800 h-12 pl-12 pr-4 focus:ring-primary focus:border-primary" 
                    placeholder="e.g., alex@mountains.com" 
                    type="email"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium">Password</label>
                  <a className="text-primary text-xs font-semibold hover:underline" href="#">Forgot?</a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-[20px]">lock</span>
                  <input 
                    className="w-full rounded-xl border-slate-200 dark:border-slate-700 dark:bg-slate-800 h-12 pl-12 pr-4 focus:ring-primary focus:border-primary" 
                    placeholder="••••••••" 
                    type="password"
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="w-full bg-primary text-white h-12 rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
              >
                Log In
              </button>
              
              <div className="flex items-center gap-4 py-2">
                <div className="h-[1px] flex-1 bg-slate-200 dark:bg-slate-800"></div>
                <span className="text-slate-400 text-xs font-medium uppercase">Or continue with</span>
                <div className="h-[1px] flex-1 bg-slate-200 dark:bg-slate-800"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button type="button" className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 h-11 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <img src="https://www.google.com/favicon.ico" alt="Google" className="size-4" />
                  <span className="text-sm font-medium">Google</span>
                </button>
                <button type="button" className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 h-11 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <span className="material-symbols-outlined text-[18px]">laptop_mac</span>
                  <span className="text-sm font-medium">Apple</span>
                </button>
              </div>
            </form>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/50 px-8 py-4 text-center border-t border-slate-100 dark:border-slate-800">
            <p className="text-slate-500 text-sm">
              New to GearSwap? <a className="text-primary font-bold hover:underline" href="#">Create account</a>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;

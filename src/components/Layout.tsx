import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
  currentPage: string;
  setCurrentPage: (page: any) => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
  { id: 'drivers', icon: 'steering_wheel_heat', label: 'Drivers' },
  { id: 'alerts', icon: 'warning', label: 'Alerts' },
  { id: 'analytics', icon: 'analytics', label: 'Analytics' },
  { id: 'settings', icon: 'settings', label: 'Settings' },
];

export default function Layout({ children, currentPage, setCurrentPage }: LayoutProps) {
  const searchPlaceholder = `SEARCH ${currentPage.toUpperCase()}...`;

  return (
    <div className="bg-background text-on-surface font-body micro-grid min-h-screen overflow-hidden flex relative">
      <div className="absolute inset-0 noise-bg pointer-events-none z-0"></div>
      {/* Sidebar */}
      <aside className="flex flex-col fixed left-0 top-0 h-full z-40 bg-slate-950/80 backdrop-blur-xl w-64 border-r border-primary/20 shadow-[0_0_30px_rgba(163,166,255,0.15)]">
        <div className="p-6">
          <h1 className="text-xl font-bold tracking-tighter text-primary uppercase italic drop-shadow-[0_0_8px_rgba(163,166,255,0.5)]">FLEET COMMANDER</h1>
          <p className="font-label tracking-wider uppercase text-[10px] text-primary/60 mt-1">SYSTEM: ONLINE</p>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-full flex items-center space-x-3 p-3 rounded-sm transition-all duration-300 relative overflow-hidden group ${
                  isActive 
                    ? 'text-primary bg-primary/10 border-r-2 border-primary shadow-[0_0_20px_rgba(163,166,255,0.3)]' 
                    : 'text-slate-500 hover:text-slate-300 hover:bg-primary/5 hover:shadow-[0_0_15px_rgba(163,166,255,0.1)]'
                }`}
              >
                {isActive && <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary/10 pointer-events-none"></div>}
                <span className={`material-symbols-outlined transition-transform duration-300 ${isActive ? 'scale-110 drop-shadow-[0_0_8px_rgba(163,166,255,0.8)]' : 'group-hover:scale-110'}`}>{item.icon}</span>
                <span className={`font-label tracking-wider uppercase text-sm transition-all duration-300 ${isActive ? 'drop-shadow-[0_0_5px_rgba(163,166,255,0.5)]' : ''}`}>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-white/5">
          <div className="flex items-center space-x-3 group cursor-pointer">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" 
                alt="Commander" 
                className="w-10 h-10 rounded-full border-2 border-primary group-hover:shadow-[0_0_15px_rgba(163,166,255,0.5)] transition-all object-cover"
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-secondary rounded-full border-2 border-slate-950 animate-pulse"></div>
            </div>
            <div>
              <p className="font-label text-xs font-bold text-white tracking-widest uppercase group-hover:text-primary transition-colors">Cmdr. Vance</p>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest">Clearance: Level 5</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 ml-64 flex flex-col h-screen overflow-hidden relative">
        {/* Topbar */}
        <header className="flex justify-between items-center w-full px-8 h-16 bg-slate-950/60 backdrop-blur-md border-b border-white/5 shrink-0 z-30 shadow-[0_4px_30px_rgba(0,0,0,0.5)] relative">
          <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>
          <div className="flex items-center bg-surface-container-low px-4 py-1.5 rounded-sm border border-white/5 max-w-md w-full focus-within:border-primary/50 focus-within:shadow-[0_0_15px_rgba(163,166,255,0.3)] transition-all group">
            <span className="material-symbols-outlined text-slate-400 text-sm mr-2 group-focus-within:text-primary transition-colors">search</span>
            <input 
              type="text" 
              placeholder={searchPlaceholder}
              className="bg-transparent border-none text-[10px] font-headline tracking-widest focus:ring-0 text-on-surface p-0 w-full placeholder-slate-600 outline-none"
            />
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-4">
              <button className="relative text-slate-400 hover:text-primary transition-colors duration-300 hover:scale-110">
                <span className="material-symbols-outlined">notifications</span>
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-tertiary rounded-full shadow-[0_0_8px_rgba(255,113,106,0.8)] animate-pulse"></span>
              </button>
              <button className="text-slate-400 hover:text-primary transition-colors duration-300 hover:scale-110">
                <span className="material-symbols-outlined">account_circle</span>
              </button>
            </div>
            <div className="h-6 w-px bg-white/10"></div>
            <div className="flex space-x-6">
              <div className="text-right">
                <p className="text-[10px] font-headline tracking-tighter text-slate-500 uppercase">Network</p>
                <p className="text-[10px] font-headline tracking-widest text-primary font-bold uppercase drop-shadow-[0_0_5px_rgba(163,166,255,0.5)]">STABLE</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-headline tracking-tighter text-slate-500 uppercase">System Status</p>
                <p className="text-[10px] font-headline tracking-widest text-secondary font-bold uppercase drop-shadow-[0_0_5px_rgba(105,246,184,0.5)]">NOMINAL // 100%</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto custom-scrollbar p-8 relative z-10">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="h-full"
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  );
}

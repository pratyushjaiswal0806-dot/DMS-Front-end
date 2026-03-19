import { motion } from 'motion/react';
import { useState } from 'react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const DRIVERS = [
  { id: 'D-01', name: 'Alex Reed', rank: 'Senior Op', level: 42, status: 'SAFE', score: 94, focus: 92, time: '4h 12m', distance: '240 mi', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop' },
  { id: 'D-02', name: 'Sarah Chen', rank: 'Elite', level: 56, status: 'WARNING', score: 82, focus: 76, time: '6h 45m', distance: '380 mi', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop', alert: 'Fatigue Detected' },
  { id: 'D-03', name: 'Marcus Jensen', rank: 'Master', level: 88, status: 'SAFE', score: 98, focus: 99, time: '2h 30m', distance: '120 mi', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=100&auto=format&fit=crop' },
  { id: 'D-04', name: 'Elena Wright', rank: 'Senior Op', level: 39, status: 'CRITICAL', score: 65, focus: 54, time: '8h 10m', distance: '450 mi', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop', alert: 'Phone Usage' },
  { id: 'D-05', name: 'David Kim', rank: 'Operative', level: 24, status: 'SAFE', score: 88, focus: 85, time: '1h 15m', distance: '60 mi', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop' },
  { id: 'D-06', name: 'Maria Garcia', rank: 'Elite', level: 61, status: 'SAFE', score: 95, focus: 94, time: '5h 20m', distance: '310 mi', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop' },
];

export default function Drivers() {
  const [filter, setFilter] = useState('ALL');

  const filteredDrivers = DRIVERS.filter(d => {
    if (filter === 'ALL') return true;
    if (filter === 'SAFE') return d.status === 'SAFE';
    if (filter === 'ALERTS') return d.status !== 'SAFE';
    return true;
  });

  return (
    <div className="flex flex-col h-full gap-6">
      {/* Header & Filters */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-headline font-bold text-white uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">OPERATIVE ROSTER</h2>
          <p className="text-xs font-label text-primary uppercase tracking-widest mt-1 drop-shadow-[0_0_5px_rgba(163,166,255,0.5)]">{DRIVERS.length} ACTIVE DEPLOYMENTS</p>
        </div>
        
        <div className="flex space-x-2 bg-surface-container-low p-1 rounded-sm border border-white/5">
          {['ALL', 'SAFE', 'ALERTS'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-[10px] font-label uppercase tracking-widest rounded-sm transition-all duration-300 ${
                filter === f 
                  ? 'bg-primary/20 text-primary border border-primary/50 shadow-[0_0_10px_rgba(163,166,255,0.3)]' 
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Driver Grid */}
      <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 overflow-y-auto custom-scrollbar pb-4">
        {filteredDrivers.map(driver => (
          <motion.div key={driver.id} variants={item} className="glass-panel-enhanced p-5 rounded-lg flex flex-col group hover:-translate-y-1 transition-all duration-300 cursor-pointer">
            
            {/* Top Section: Identity & Status */}
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img src={driver.avatar} alt={driver.name} className="w-12 h-12 rounded-full border-2 border-white/10 object-cover group-hover:border-primary/50 transition-colors" />
                  <div className="absolute -bottom-2 -right-2 bg-slate-900 border border-white/20 text-[8px] font-mono text-white px-1.5 py-0.5 rounded-sm">
                    LVL {driver.level}
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-headline font-bold text-white uppercase tracking-wider group-hover:text-primary transition-colors">{driver.name}</h3>
                  <p className="text-[9px] font-label text-slate-400 uppercase tracking-widest">{driver.rank} // {driver.id}</p>
                </div>
              </div>
              
              <div className="flex flex-col items-end">
                <div className={`px-2 py-1 rounded-sm border backdrop-blur-md flex items-center space-x-1 ${
                  driver.status === 'SAFE' ? 'bg-secondary/10 border-secondary/30 text-secondary glow-secondary' :
                  driver.status === 'WARNING' ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.3)]' :
                  'bg-tertiary/10 border-tertiary/30 text-tertiary glow-error-pulse'
                }`}>
                  <span className="text-[9px] font-bold uppercase tracking-widest">{driver.status}</span>
                </div>
                <p className="text-2xl font-headline font-bold text-white mt-2 drop-shadow-[0_0_5px_rgba(255,255,255,0.3)]">{driver.score}</p>
              </div>
            </div>

            {/* Middle Section: Metrics */}
            <div className="grid grid-cols-3 gap-2 py-4 border-y border-white/5 mb-4">
              <div className="flex flex-col">
                <span className="text-[8px] font-label text-slate-500 uppercase tracking-widest mb-1">Focus</span>
                <span className="text-xs font-mono text-white">{driver.focus}%</span>
              </div>
              <div className="flex flex-col border-l border-white/5 pl-2">
                <span className="text-[8px] font-label text-slate-500 uppercase tracking-widest mb-1">Drive Time</span>
                <span className="text-xs font-mono text-white">{driver.time}</span>
              </div>
              <div className="flex flex-col border-l border-white/5 pl-2">
                <span className="text-[8px] font-label text-slate-500 uppercase tracking-widest mb-1">Distance</span>
                <span className="text-xs font-mono text-white">{driver.distance}</span>
              </div>
            </div>

            {/* Bottom Section: Alerts / Actions */}
            <div className="mt-auto">
              {driver.alert ? (
                <div className="flex items-center justify-between bg-tertiary/10 border border-tertiary/30 p-2 rounded-sm">
                  <div className="flex items-center space-x-2">
                    <span className="material-symbols-outlined text-tertiary text-sm animate-pulse">warning</span>
                    <span className="text-[10px] font-label text-tertiary uppercase tracking-widest">{driver.alert}</span>
                  </div>
                  <button className="text-[9px] font-label text-white bg-tertiary/20 hover:bg-tertiary/40 px-2 py-1 rounded-sm transition-colors">INTERVENE</button>
                </div>
              ) : (
                <div className="flex items-center justify-between bg-secondary/5 border border-secondary/10 p-2 rounded-sm">
                  <div className="flex items-center space-x-2">
                    <span className="material-symbols-outlined text-secondary text-sm">check_circle</span>
                    <span className="text-[10px] font-label text-secondary uppercase tracking-widest">Operating Nominally</span>
                  </div>
                  <button className="text-[9px] font-label text-slate-300 hover:text-white hover:bg-white/5 px-2 py-1 rounded-sm transition-colors">DETAILS</button>
                </div>
              )}
            </div>

          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

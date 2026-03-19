import { motion } from 'motion/react';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Analytics() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="h-full flex flex-col">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-headline font-bold text-white uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Performance Analytics</h2>
          <p className="text-xs font-label text-primary uppercase tracking-widest mt-1 drop-shadow-[0_0_5px_rgba(163,166,255,0.5)]">Fleet Intelligence & Insights</p>
        </div>
        <div className="flex space-x-4">
          <button className="glass-panel-enhanced px-4 py-2 rounded-sm text-xs font-label uppercase tracking-widest text-slate-300 hover:text-white hover:border-primary/50 transition-all flex items-center space-x-2 group">
            <span className="material-symbols-outlined text-[16px] group-hover:text-primary transition-colors">sync</span>
            <span>Refresh Data</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6 flex-1">
        {/* Main Chart Area */}
        <motion.div variants={item} className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="glass-panel-enhanced rounded-lg p-6 flex-1 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-all duration-500"></div>
            <div className="flex justify-between items-center mb-6 relative z-10">
              <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest group-hover:text-slate-300 transition-colors">Fleet Risk Trend (30 Days)</h3>
              <div className="flex space-x-4 text-[10px] font-label uppercase tracking-widest">
                <div className="flex items-center space-x-2"><div className="w-2 h-2 bg-secondary rounded-full glow-secondary"></div><span className="text-slate-300">Safety Score</span></div>
                <div className="flex items-center space-x-2"><div className="w-2 h-2 bg-tertiary rounded-full glow-error"></div><span className="text-slate-300">Incident Rate</span></div>
              </div>
            </div>
            
            {/* Mock Chart */}
            <div className="w-full h-[300px] relative z-10 flex items-end justify-between px-4 pb-8 border-b border-white/10">
              {/* Grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                {[1,2,3,4,5].map(i => <div key={i} className="w-full h-px bg-white/5"></div>)}
              </div>
              
              {/* SVG Line Chart Mock */}
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <path d="M0,250 Q100,200 200,220 T400,150 T600,180 T800,100 T1000,120" fill="none" stroke="var(--color-secondary)" strokeWidth="3" className="drop-shadow-[0_0_8px_rgba(105,246,184,0.5)]" />
                <path d="M0,100 Q100,150 200,130 T400,200 T600,170 T800,250 T1000,230" fill="none" stroke="var(--color-tertiary)" strokeWidth="3" className="drop-shadow-[0_0_8px_rgba(255,113,106,0.5)]" />
              </svg>
            </div>
            <div className="flex justify-between px-4 mt-4 text-[10px] font-label text-slate-500 uppercase tracking-widest">
              <span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="glass-panel-enhanced rounded-lg p-6 group hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest mb-4 group-hover:text-slate-300 transition-colors">AI Insights</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-3 bg-surface-container/30 rounded-sm border-l-2 border-tertiary hover:bg-surface-container/50 transition-colors">
                  <span className="material-symbols-outlined text-tertiary text-sm mt-0.5 glow-error">warning</span>
                  <p className="text-xs text-slate-300 leading-relaxed">Fatigue incidents peak between 14:00 and 16:00. Recommend scheduling breaks during this window.</p>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-surface-container/30 rounded-sm border-l-2 border-secondary hover:bg-surface-container/50 transition-colors">
                  <span className="material-symbols-outlined text-secondary text-sm mt-0.5 glow-secondary">trending_up</span>
                  <p className="text-xs text-slate-300 leading-relaxed">Overall fleet safety improved by 4.2% following the new training module deployment.</p>
                </div>
              </div>
            </div>
            <div className="glass-panel-enhanced rounded-lg p-6 group hover:-translate-y-1 transition-all duration-300">
              <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest mb-4 group-hover:text-slate-300 transition-colors">Attention Stability</h3>
              <div className="flex items-center justify-center h-32 relative">
                <div className="absolute inset-0 bg-primary/5 blur-2xl rounded-full group-hover:bg-primary/10 transition-all duration-500"></div>
                <div className="relative w-24 h-24">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="12" />
                    <circle cx="50" cy="50" r="40" fill="none" stroke="var(--color-primary)" strokeWidth="12" strokeDasharray="251" strokeDashoffset="60" className="drop-shadow-[0_0_10px_rgba(163,166,255,0.8)]" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl font-headline font-bold text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]">76%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Sidebar */}
        <motion.div variants={item} className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <div className="glass-panel-enhanced rounded-lg p-6 flex-1 group hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest mb-6 group-hover:text-slate-300 transition-colors">Top Operatives</h3>
            <div className="space-y-6">
              {[
                { name: 'M. Jensen', score: 98, color: 'secondary' },
                { name: 'S. Chen', score: 92, color: 'secondary' },
                { name: 'E. Wright', score: 88, color: 'primary' },
                { name: 'R. Gomez', score: 85, color: 'primary' },
                { name: 'L. Kim', score: 82, color: 'primary' },
              ].map((driver, i) => (
                <div key={i} className="hover:bg-surface-container/30 p-2 -mx-2 rounded-sm transition-colors cursor-pointer">
                  <div className="flex justify-between text-xs mb-2">
                    <span className="font-bold text-white">{driver.name}</span>
                    <span className={`text-${driver.color} font-headline font-bold drop-shadow-[0_0_5px_var(--color-${driver.color})]`}>{driver.score}</span>
                  </div>
                  <div className="h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                    <div 
                      className={`h-full bg-${driver.color} shadow-[0_0_10px_var(--color-${driver.color})]`} 
                      style={{ width: `${driver.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

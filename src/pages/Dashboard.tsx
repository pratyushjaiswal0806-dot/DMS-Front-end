import { motion } from 'motion/react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Dashboard() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="grid grid-cols-12 gap-6 h-full">
      {/* Main Feed & Monitoring */}
      <motion.div variants={item} className="col-span-12 lg:col-span-8 flex flex-col gap-6">
        
        {/* Driver Monitoring Hero */}
        <div className="glass-panel-enhanced rounded-lg overflow-hidden relative flex flex-col min-h-[450px] cyber-edge group transition-all duration-500 hover:shadow-[0_0_30px_rgba(163,166,255,0.2)]">
          {/* Header Info */}
          <div className="absolute top-0 left-0 right-0 z-30 flex justify-between items-start p-4 bg-gradient-to-b from-slate-950/90 via-slate-950/50 to-transparent">
            <div>
              <h2 className="text-lg font-headline font-bold text-white uppercase tracking-widest drop-shadow-md">Cmdr. Alex Reed</h2>
              <p className="text-[10px] font-label text-slate-300 uppercase tracking-widest flex items-center mt-1">
                <span className="material-symbols-outlined text-[12px] mr-1">location_on</span>
                Sector 7-B // Interstate 405
              </p>
            </div>
            <div className="flex flex-col items-end space-y-2">
              <div className="bg-secondary/20 border border-secondary/50 px-3 py-1 rounded-sm backdrop-blur-md glow-secondary">
                <span className="text-xs font-label font-bold text-secondary uppercase tracking-widest">SAFE</span>
              </div>
              <div className="bg-slate-950/80 px-3 py-1 rounded-sm backdrop-blur-md border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)]">
                <span className="text-xs font-headline font-bold text-white">88 <span className="text-[10px] text-slate-400">MPH</span></span>
              </div>
            </div>
          </div>

          {/* Live Camera Feed */}
          <div className="relative flex-1 w-full h-full">
            <div className="absolute top-16 left-4 z-20 flex items-center space-x-2 bg-slate-950/80 px-3 py-1.5 rounded-sm backdrop-blur-md border border-white/10">
              <div className="w-2 h-2 bg-tertiary rounded-full animate-pulse-fast shadow-[0_0_8px_rgba(255,113,106,0.8)]"></div>
              <span className="text-[10px] font-label tracking-widest text-white uppercase">REC</span>
            </div>
            <div className="absolute top-16 right-4 z-20 flex space-x-2">
              <div className="bg-slate-950/80 px-3 py-1.5 rounded-sm backdrop-blur-md border border-white/10 text-[10px] font-label tracking-widest text-primary">
                CAM-ID: XJ-09
              </div>
            </div>
            
            <img 
              src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop" 
              alt="Dashcam Feed" 
              className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700"
            />
            <div className="scanning-line"></div>
          </div>
          
          {/* Detection Engine */}
          <div className="absolute bottom-4 left-4 right-4 z-20 grid grid-cols-4 gap-4">
            {[
              { label: 'Phone Usage', val: 'NO', color: 'secondary' },
              { label: 'Eyes Closed', val: 'NO', color: 'secondary' },
              { label: 'Yawning', val: 'YES', color: 'tertiary' },
              { label: 'Looking Away', val: 'NO', color: 'secondary' }
            ].map((signal, i) => (
              <div key={signal.label} className={`bg-slate-950/90 p-3 rounded-sm backdrop-blur-md border border-${signal.color}/30 shadow-[0_0_15px_rgba(0,0,0,0.8)] transition-all duration-300 hover:scale-105 ${signal.val === 'YES' ? 'glow-error-pulse border-tertiary/60' : ''}`}>
                <p className="text-[9px] font-label text-slate-400 uppercase tracking-widest">{signal.label}</p>
                <div className="flex items-center justify-between mt-1">
                  <p className={`text-sm font-headline font-bold text-${signal.color} ${signal.val === 'YES' ? 'drop-shadow-[0_0_8px_rgba(255,113,106,0.8)]' : ''}`}>
                    {signal.val}
                  </p>
                  {signal.val === 'YES' && <span className="material-symbols-outlined text-tertiary text-sm animate-pulse drop-shadow-[0_0_8px_rgba(255,113,106,0.8)]">warning</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6">
          {[
            { label: 'Total Alerts', value: '142', icon: 'warning', color: 'tertiary' },
            { label: 'Driving Time', value: '1,204h', icon: 'schedule', color: 'primary' },
            { label: 'Safety %', value: '94.2%', icon: 'verified_user', color: 'secondary' }
          ].map((stat, i) => (
            <div key={i} className={`glass-panel-enhanced p-5 rounded-lg border-b-2 border-b-${stat.color} hover:-translate-y-1 transition-all duration-300 group`}>
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[10px] font-label text-slate-400 uppercase tracking-widest group-hover:text-slate-300 transition-colors">{stat.label}</p>
                  <p className="text-3xl font-headline font-bold text-white mt-2 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">{stat.value}</p>
                </div>
                <span className={`material-symbols-outlined text-${stat.color} bg-${stat.color}/10 p-2 rounded-sm group-hover:bg-${stat.color}/20 group-hover:shadow-[0_0_15px_var(--color-${stat.color})] transition-all`}>{stat.icon}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Trend Graph & Incident Log */}
        <div className="grid grid-cols-2 gap-6">
          {/* Trend Graph */}
          <div className="glass-panel-enhanced p-6 rounded-lg relative overflow-hidden group">
            <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest mb-4 group-hover:text-primary transition-colors">LAST 24 HOURS</h3>
            <div className="w-full h-[150px] relative flex items-end justify-between pb-4 border-b border-white/10">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                {[1,2,3,4].map(i => <div key={i} className="w-full h-px bg-white/5"></div>)}
              </div>
              <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.2" />
                    <stop offset="50%" stopColor="var(--color-primary)" stopOpacity="1" />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <path d="M0,120 Q50,130 100,100 T200,80 T300,110 T400,40 T500,90" fill="none" stroke="url(#lineGrad)" strokeWidth="3" className="drop-shadow-[0_0_8px_rgba(163,166,255,0.8)]" />
                <circle cx="400" cy="40" r="4" fill="var(--color-tertiary)" className="animate-pulse drop-shadow-[0_0_10px_rgba(255,113,106,1)]" />
              </svg>
              <div className="absolute top-[20px] left-[380px] bg-tertiary/20 border border-tertiary text-tertiary text-[9px] px-2 py-0.5 rounded-sm glow-error">PEAK</div>
            </div>
            <div className="flex justify-between mt-2 text-[9px] font-label text-slate-500 uppercase tracking-widest">
              <span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span><span>24:00</span>
            </div>
          </div>

          {/* Incident Log */}
          <div className="glass-panel-enhanced p-6 rounded-lg flex flex-col group">
            <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest mb-4 group-hover:text-primary transition-colors">Incident Log</h3>
            <div className="space-y-3 flex-1 overflow-y-auto custom-scrollbar pr-2">
              {[
                { time: '14:22:05', event: 'Phone Detected', ago: '2m ago', color: 'tertiary' },
                { time: '13:15:42', event: 'Harsh Braking', ago: '1h ago', color: 'primary' },
                { time: '11:04:19', event: 'Fatigue Sign', ago: '3h ago', color: 'tertiary' },
                { time: '09:45:00', event: 'Speeding', ago: '4h ago', color: 'secondary' }
              ].map((log, i) => (
                <div key={i} className="flex items-center justify-between p-2 bg-surface-container rounded-sm border-l-2 border-l-transparent hover:border-l-primary transition-all group">
                  <div className="flex items-center space-x-3">
                    <div className={`w-1.5 h-1.5 rounded-full bg-${log.color} shadow-[0_0_5px_var(--color-${log.color})]`}></div>
                    <div>
                      <p className="text-xs font-bold text-white group-hover:text-primary transition-colors">{log.event}</p>
                      <p className="text-[9px] font-mono text-slate-400">{log.time}</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-label text-slate-500 uppercase tracking-widest">{log.ago}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </motion.div>

      {/* Sidebar Panels */}
      <motion.div variants={item} className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        
        {/* Risk Panel */}
        <div className="glass-panel-enhanced p-6 rounded-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-colors duration-700"></div>
          <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest mb-6 group-hover:text-secondary transition-colors">Risk Index</h3>
          <div className="flex items-center justify-center py-2">
            <div className="relative w-40 h-40 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                <circle cx="50" cy="50" r="45" fill="none" stroke="var(--color-secondary)" strokeWidth="8" strokeDasharray="283" strokeDashoffset="249" className="drop-shadow-[0_0_12px_rgba(105,246,184,0.8)] transition-all duration-1000" />
              </svg>
              <div className="absolute text-center">
                <span className="text-4xl font-headline font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">12</span>
                <p className="text-[9px] font-label text-secondary uppercase tracking-widest mt-1 drop-shadow-[0_0_5px_rgba(105,246,184,0.5)]">LOW RISK</p>
              </div>
            </div>
          </div>
          <div className="flex justify-between mt-4 text-[9px] font-label text-slate-500 uppercase tracking-widest px-4">
            <div className="flex flex-col items-center"><span className="text-secondary drop-shadow-[0_0_5px_rgba(105,246,184,0.5)]">MIN</span><span>0</span></div>
            <div className="flex flex-col items-center"><span className="text-primary drop-shadow-[0_0_5px_rgba(163,166,255,0.5)]">AVG</span><span>45</span></div>
            <div className="flex flex-col items-center"><span className="text-tertiary drop-shadow-[0_0_5px_rgba(255,113,106,0.5)]">CRIT</span><span>85+</span></div>
          </div>
        </div>

        {/* Focus Panel */}
        <div className="glass-panel-enhanced p-6 rounded-lg group">
          <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest mb-4 group-hover:text-primary transition-colors">Focus Level</h3>
          <div className="flex justify-between items-end mb-2">
            <span className="text-3xl font-headline font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">92%</span>
            <span className="text-[10px] font-label text-secondary uppercase tracking-widest mb-1 drop-shadow-[0_0_5px_rgba(105,246,184,0.5)]">EXCELLENT CONDITION</span>
          </div>
          <div className="h-2 w-full bg-surface-container flex gap-1 overflow-hidden rounded-full p-0.5 border border-white/5">
            <div className="h-full w-1/4 bg-secondary shadow-[0_0_10px_var(--color-secondary)] rounded-full"></div>
            <div className="h-full w-1/4 bg-secondary shadow-[0_0_10px_var(--color-secondary)] rounded-full"></div>
            <div className="h-full w-1/4 bg-secondary shadow-[0_0_10px_var(--color-secondary)] rounded-full"></div>
            <div className="h-full w-1/4 bg-secondary/20 rounded-full"></div>
          </div>
        </div>

        {/* Fleet Rankings */}
        <div className="glass-panel-enhanced p-6 rounded-lg flex-1 flex flex-col group">
          <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest mb-4 group-hover:text-primary transition-colors">Fleet Rankings</h3>
          <div className="space-y-3 flex-1">
            {[
              { rank: '🥇', name: 'M. Jensen', score: 98 },
              { rank: '🥈', name: 'S. Chen', score: 92 },
              { rank: '🥉', name: 'E. Wright', score: 88 },
            ].map((driver, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-surface-container/50 rounded-sm border border-white/5 hover:border-primary/30 hover:bg-surface-container transition-all cursor-pointer">
                <div className="flex items-center space-x-3">
                  <span className="text-lg drop-shadow-[0_0_5px_rgba(255,255,255,0.5)]">{driver.rank}</span>
                  <span className="text-xs font-bold text-white">{driver.name}</span>
                </div>
                <span className="text-xs font-mono text-secondary drop-shadow-[0_0_5px_rgba(105,246,184,0.5)]">{driver.score}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="glass-panel-enhanced p-6 rounded-lg group">
          <h3 className="text-xs font-label text-slate-400 uppercase tracking-widest mb-4 group-hover:text-primary transition-colors">Achievements</h3>
          <div className="flex justify-between">
            {[
              { icon: 'psychology', label: 'Focus Master', color: 'primary' },
              { icon: 'verified', label: 'Safe Driver', color: 'secondary' },
              { icon: 'do_not_disturb_on', label: 'Zero Distract', color: 'tertiary' }
            ].map((ach, i) => (
              <div key={i} className="flex flex-col items-center space-y-2 group cursor-pointer">
                <div className={`w-10 h-10 rounded-full bg-${ach.color}/10 border border-${ach.color}/30 flex items-center justify-center group-hover:bg-${ach.color}/20 transition-colors`}>
                  <span className={`material-symbols-outlined text-${ach.color} text-lg`}>{ach.icon}</span>
                </div>
                <span className="text-[8px] font-label text-slate-400 uppercase tracking-widest text-center w-16">{ach.label}</span>
              </div>
            ))}
          </div>
        </div>

      </motion.div>
    </motion.div>
  );
}

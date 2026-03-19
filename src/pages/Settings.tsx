import { motion } from 'motion/react';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Settings() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="h-full flex flex-col max-w-5xl mx-auto w-full">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-headline font-bold text-white uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">System Configuration</h2>
          <p className="text-xs font-label text-primary uppercase tracking-widest mt-1 drop-shadow-[0_0_5px_rgba(163,166,255,0.5)]">Parameters & Thresholds</p>
        </div>
        <div className="flex space-x-4">
          <button className="glass-panel-enhanced px-4 py-2 rounded-sm text-xs font-label uppercase tracking-widest text-slate-300 hover:text-white hover:border-tertiary/50 transition-all group">
            <span className="group-hover:text-tertiary transition-colors">Factory Reset</span>
          </button>
          <button className="bg-primary/10 border border-primary/30 px-4 py-2 rounded-sm text-xs font-label uppercase tracking-widest text-primary hover:bg-primary/20 hover:shadow-[0_0_15px_rgba(163,166,255,0.4)] hover:border-primary/50 transition-all glow-primary">
            Save Changes
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div variants={item} className="glass-panel-enhanced rounded-lg p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-all duration-500"></div>
          <h3 className="text-xs font-label text-primary uppercase tracking-widest mb-6 border-b border-white/10 pb-4 relative z-10 drop-shadow-[0_0_5px_rgba(163,166,255,0.5)]">Alert Sensitivity</h3>
          <div className="space-y-6 relative z-10">
            {[
              { label: 'Fatigue Detection', val: 80, color: 'tertiary' },
              { label: 'Distraction (Phone)', val: 95, color: 'primary' },
              { label: 'Harsh Braking', val: 60, color: 'secondary' }
            ].map((setting, i) => (
              <div key={i} className="group/slider">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-slate-300 group-hover/slider:text-white transition-colors">{setting.label}</span>
                  <span className={`text-${setting.color} font-mono drop-shadow-[0_0_5px_var(--color-${setting.color})]`}>{setting.val}%</span>
                </div>
                <div className="relative w-full h-1.5 bg-surface-container rounded-lg overflow-hidden">
                  <div className={`absolute top-0 left-0 h-full bg-${setting.color} shadow-[0_0_10px_var(--color-${setting.color})]`} style={{ width: `${setting.val}%` }}></div>
                  <input type="range" min="0" max="100" defaultValue={setting.val} className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer" />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div variants={item} className="glass-panel-enhanced rounded-lg p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl group-hover:bg-secondary/10 transition-all duration-500"></div>
          <h3 className="text-xs font-label text-primary uppercase tracking-widest mb-6 border-b border-white/10 pb-4 relative z-10 drop-shadow-[0_0_5px_rgba(163,166,255,0.5)]">Hardware Status</h3>
          <div className="space-y-6 relative z-10">
            {[
              { label: 'Camera Array Temp', val: '42°C', status: 'Normal', color: 'secondary' },
              { label: 'Neural Core Load', val: '88%', status: 'High', color: 'primary' },
              { label: 'Telemetry Uplink', val: '99.9%', status: 'Stable', color: 'secondary' }
            ].map((hw, i) => (
              <div key={i} className="flex justify-between items-center p-3 bg-surface-container/30 hover:bg-surface-container/60 rounded-sm border border-white/5 hover:border-white/10 transition-all cursor-default">
                <div>
                  <p className="text-xs text-slate-300">{hw.label}</p>
                  <p className={`text-[10px] font-label uppercase tracking-widest mt-1 ${hw.status === 'High' ? 'text-primary glow-primary' : 'text-secondary glow-secondary'}`}>{hw.status}</p>
                </div>
                <span className={`text-lg font-headline font-bold text-${hw.color} drop-shadow-[0_0_8px_var(--color-${hw.color})]`}>{hw.val}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

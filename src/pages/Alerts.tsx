import { motion } from 'motion/react';

const ALERTS = [
  { id: 'EVT-9921', time: '14:22:05', driver: 'M. Jensen', type: 'Phone Usage', severity: 'Critical', status: 'Unresolved', color: 'tertiary' },
  { id: 'EVT-9920', time: '13:15:42', driver: 'A. Reed', type: 'Harsh Braking', severity: 'Warning', status: 'Reviewed', color: 'primary' },
  { id: 'EVT-9919', time: '11:04:19', driver: 'S. Chen', type: 'Fatigue Sign', severity: 'Critical', status: 'Action Taken', color: 'tertiary' },
  { id: 'EVT-9918', time: '09:45:00', driver: 'J. Doe', type: 'Speeding', severity: 'Info', status: 'Logged', color: 'secondary' },
  { id: 'EVT-9917', time: '08:30:12', driver: 'E. Wright', type: 'Lane Departure', severity: 'Warning', status: 'Reviewed', color: 'primary' },
  { id: 'EVT-9916', time: '07:15:55', driver: 'K. Patel', type: 'Tailgating', severity: 'Critical', status: 'Unresolved', color: 'tertiary' },
];

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.05 } }
};

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0 }
};

export default function Alerts() {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-2xl font-headline font-bold text-white uppercase tracking-widest drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Alert Registry</h2>
          <p className="text-xs font-label text-primary uppercase tracking-widest mt-1 drop-shadow-[0_0_5px_rgba(163,166,255,0.5)]">Real-time Event Log</p>
        </div>
        <div className="flex space-x-4">
          <button className="glass-panel-enhanced px-4 py-2 rounded-sm text-xs font-label uppercase tracking-widest text-slate-300 hover:text-white hover:border-primary/50 transition-all flex items-center space-x-2 group">
            <span className="material-symbols-outlined text-[16px] group-hover:text-primary transition-colors">download</span>
            <span>Export Log</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        {[
          { label: 'Critical Events', value: '24', trend: '+12%', color: 'tertiary' },
          { label: 'Warnings', value: '86', trend: '-5%', color: 'primary' },
          { label: 'Total Logged', value: '1,204', trend: '+2%', color: 'secondary' }
        ].map((stat, i) => (
          <div key={i} className={`glass-panel-enhanced p-6 rounded-lg relative overflow-hidden group hover:-translate-y-1 transition-all duration-300`}>
            <div className={`absolute top-0 right-0 w-24 h-24 bg-${stat.color}/10 rounded-full blur-2xl group-hover:bg-${stat.color}/20 transition-all duration-500`}></div>
            <p className="text-[10px] font-label text-slate-400 uppercase tracking-widest group-hover:text-slate-300 transition-colors">{stat.label}</p>
            <div className="flex items-end space-x-4 mt-2">
              <p className={`text-4xl font-headline font-bold text-${stat.color} drop-shadow-[0_0_10px_var(--color-${stat.color})]`}>{stat.value}</p>
              <p className={`text-xs font-label ${stat.trend.startsWith('+') ? (stat.color === 'tertiary' ? 'text-tertiary drop-shadow-[0_0_5px_rgba(255,113,106,0.5)]' : 'text-secondary drop-shadow-[0_0_5px_rgba(105,246,184,0.5)]') : 'text-secondary drop-shadow-[0_0_5px_rgba(105,246,184,0.5)]'} mb-1`}>{stat.trend}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-panel-enhanced rounded-lg flex-1 flex flex-col overflow-hidden">
        <div className="grid grid-cols-6 gap-4 p-4 border-b border-white/10 bg-slate-950/50 text-[10px] font-label text-slate-400 uppercase tracking-widest">
          <div className="col-span-1">Event ID</div>
          <div className="col-span-1">Time</div>
          <div className="col-span-1">Operative</div>
          <div className="col-span-1">Type</div>
          <div className="col-span-1">Severity</div>
          <div className="col-span-1 text-right">Status</div>
        </div>
        
        <motion.div variants={container} initial="hidden" animate="show" className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
          {ALERTS.map((alert, i) => (
            <motion.div key={i} variants={item} className="grid grid-cols-6 gap-4 p-3 items-center bg-surface-container/30 hover:bg-surface-container/80 rounded-sm border-l-2 border-transparent hover:border-l-primary transition-all cursor-pointer group">
              <div className="col-span-1 text-xs font-mono text-slate-300 group-hover:text-white transition-colors">{alert.id}</div>
              <div className="col-span-1 text-xs text-slate-400">{alert.time}</div>
              <div className="col-span-1 text-xs font-bold text-white group-hover:text-primary transition-colors">{alert.driver}</div>
              <div className="col-span-1 text-xs text-slate-300">{alert.type}</div>
              <div className="col-span-1">
                <span className={`text-[9px] font-label uppercase tracking-widest px-2 py-1 rounded-sm bg-${alert.color}/10 text-${alert.color} border border-${alert.color}/30 ${alert.severity === 'Critical' ? 'glow-error-pulse' : ''}`}>
                  {alert.severity}
                </span>
              </div>
              <div className="col-span-1 text-right text-xs text-slate-400 group-hover:text-primary transition-colors">
                {alert.status}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

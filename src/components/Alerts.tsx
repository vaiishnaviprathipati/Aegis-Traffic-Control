import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  Navigation, 
  Info, 
  Activity,
  Filter,
  Trash2,
  Download,
  CheckCircle2
} from 'lucide-react';
import { Alert } from '../types';

interface AlertsProps {
  alerts: Alert[];
}

type FilterType = 'All' | 'Stolen' | 'Speed' | 'Accident';

const Alerts: React.FC<AlertsProps> = ({ alerts }) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');

  const filteredAlerts = activeFilter === 'All' 
    ? alerts 
    : alerts.filter(alert => alert.type === activeFilter);

  const filterOptions: FilterType[] = ['All', 'Stolen', 'Speed', 'Accident'];

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="p-6 border-b border-panel-border flex justify-between items-center bg-white/5">
        <div>
          <h2 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-neon-red" />
            Incident Response Feed
          </h2>
          <p className="text-slate-500 text-xs mt-1">Real-time alerts and system-wide notifications</p>
        </div>
        <div className="flex gap-2">
          <div className="flex bg-black/40 border border-panel-border rounded-xl p-1 mr-4">
            {filterOptions.map((option) => (
              <button
                key={option}
                onClick={() => setActiveFilter(option)}
                className={`px-4 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                  activeFilter === option 
                    ? 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30' 
                    : 'text-slate-500 hover:text-slate-300 border border-transparent'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
          <button className="px-4 py-2 bg-panel-bg border border-panel-border rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors flex items-center gap-2 text-slate-400">
            <Trash2 className="w-4 h-4" /> Clear
          </button>
          <button className="px-4 py-2 bg-neon-blue/10 border border-neon-blue/30 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-neon-blue/20 transition-colors flex items-center gap-2 text-neon-blue">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        <AnimatePresence initial={false}>
          {filteredAlerts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-4 opacity-50">
              {activeFilter === 'All' ? (
                <>
                  <Activity className="w-16 h-16 animate-pulse" />
                  <p className="text-lg font-mono uppercase tracking-widest">Awaiting system triggers...</p>
                </>
              ) : (
                <>
                  <CheckCircle2 className="w-16 h-16 text-neon-green/40" />
                  <p className="text-lg font-mono uppercase tracking-widest">No {activeFilter} alerts detected</p>
                </>
              )}
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className={`p-6 rounded-2xl border bg-panel-bg backdrop-blur-md relative overflow-hidden group transition-all hover:scale-[1.01] ${
                  alert.type === 'Stolen' || alert.type === 'Accident' 
                    ? 'border-neon-red/30 hover:border-neon-red/60' 
                    : 'border-neon-orange/30 hover:border-neon-orange/60'
                }`}
              >
                <div className={`absolute top-0 left-0 w-1.5 h-full ${
                  alert.type === 'Stolen' || alert.type === 'Accident' ? 'bg-neon-red' : 'bg-neon-orange'
                }`}></div>
                
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl ${
                      alert.type === 'Stolen' || alert.type === 'Accident' ? 'bg-neon-red/20 text-neon-red' : 'bg-neon-orange/20 text-neon-orange'
                    }`}>
                      <AlertTriangle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white uppercase tracking-wide">{alert.type} Detected</h3>
                      <p className="text-xs text-slate-500 font-mono uppercase tracking-widest">{alert.id} • {alert.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-neon-red/10 border border-neon-red/30 rounded-xl text-[10px] text-neon-red font-bold uppercase tracking-widest hover:bg-neon-red/20 transition-all">
                      Dispatch Unit
                    </button>
                    <button className="p-2 bg-white/5 rounded-xl hover:bg-white/10 transition-colors">
                      <Info className="w-5 h-5 text-slate-400" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-8">
                  <AlertDetail label="License Plate" value={alert.licensePlate} mono />
                  <AlertDetail label="Camera Source" value={alert.cameraId} mono />
                  <AlertDetail label="Location" value={alert.location} icon={<Navigation className="w-3 h-3 text-neon-blue" />} />
                  <AlertDetail label="Severity" value={alert.severity.toUpperCase()} color={alert.severity === 'high' ? 'text-neon-red' : 'text-neon-orange'} />
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

function AlertDetail({ label, value, mono, icon, color }: { label: string, value: string, mono?: boolean, icon?: React.ReactNode, color?: string }) {
  return (
    <div className="space-y-1">
      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{label}</p>
      <p className={`text-sm flex items-center gap-2 ${mono ? 'font-mono font-bold' : ''} ${color || 'text-slate-200'}`}>
        {icon}
        {value}
      </p>
    </div>
  );
}

export default Alerts;

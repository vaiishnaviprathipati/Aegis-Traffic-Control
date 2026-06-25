import React from 'react';
import { motion } from 'motion/react';
import { 
  Car, 
  AlertTriangle, 
  Shield, 
  Activity, 
  TrendingUp,
  Clock,
  Navigation
} from 'lucide-react';
import { Stats, Vehicle, Alert } from '../types';

interface OverviewProps {
  stats: Stats;
  recentVehicles: Vehicle[];
  recentAlerts: Alert[];
}

const Overview: React.FC<OverviewProps> = ({ stats, recentVehicles, recentAlerts }) => {
  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto custom-scrollbar">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tight">System Overview</h2>
          <p className="text-slate-500 text-sm">Real-time status of city-wide traffic monitoring</p>
        </div>
        <div className="flex gap-4">
          <div className="px-4 py-2 bg-panel-bg border border-panel-border rounded-xl flex items-center gap-2">
            <Clock className="w-4 h-4 text-neon-blue" />
            <span className="text-sm font-mono text-slate-300">{new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard label="Total Detections" value={stats.totalDetected} icon={<Car />} color="blue" trend="+12%" />
        <StatCard label="Violations" value={stats.totalViolations} icon={<AlertTriangle />} color="orange" trend="+5%" />
        <StatCard label="Stolen Vehicles" value={stats.stolenDetected} icon={<Shield />} color="red" trend="0%" />
        <StatCard label="Accidents" value={stats.accidentsDetected} icon={<Activity />} color="red" trend="Stable" />
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-panel-bg border border-panel-border rounded-2xl p-6 backdrop-blur-md">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-neon-blue">Recent Detections</h3>
            <button className="text-[10px] text-slate-500 hover:text-white uppercase font-bold">View All</button>
          </div>
          <div className="space-y-4">
            {recentVehicles.slice(0, 5).map((v) => (
              <div key={v.id} className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-panel-border/30">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${v.status === 'Normal' ? 'bg-neon-green/10 text-neon-green' : 'bg-neon-red/10 text-neon-red'}`}>
                    <Car className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-mono font-bold text-white">{v.licensePlate}</p>
                    <p className="text-[10px] text-slate-500 uppercase">{v.type} • {v.location}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-mono text-slate-300">{v.speed} KM/H</p>
                  <p className="text-[9px] text-slate-500">{v.lastDetected}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Critical Alerts */}
        <div className="bg-panel-bg border border-panel-border rounded-2xl p-6 backdrop-blur-md">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-neon-red">Critical Alerts</h3>
            <button className="text-[10px] text-slate-500 hover:text-white uppercase font-bold">Clear All</button>
          </div>
          <div className="space-y-4">
            {recentAlerts.slice(0, 5).map((alert) => (
              <div key={alert.id} className="flex items-center gap-4 p-3 bg-neon-red/5 rounded-xl border border-neon-red/20">
                <div className="p-2 bg-neon-red/20 rounded-lg">
                  <AlertTriangle className="w-4 h-4 text-neon-red" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-white">{alert.type} Detected</p>
                  <p className="text-[10px] text-slate-400 uppercase">{alert.licensePlate} • {alert.location}</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 font-mono">{alert.timestamp}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

function StatCard({ label, value, icon, color, trend }: { label: string, value: number, icon: React.ReactNode, color: 'blue' | 'red' | 'orange', trend: string }) {
  const colorMap = {
    blue: 'text-neon-blue border-neon-blue/20 bg-neon-blue/5',
    red: 'text-neon-red border-neon-red/20 bg-neon-red/5',
    orange: 'text-neon-orange border-neon-orange/20 bg-neon-orange/5',
  };

  return (
    <div className={`p-5 rounded-2xl border backdrop-blur-md flex items-center gap-4 transition-all hover:scale-[1.02] ${colorMap[color]}`}>
      <div className="p-3 rounded-xl bg-black/40 border border-current opacity-80">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-6 h-6' })}
      </div>
      <div>
        <p className="text-[10px] uppercase font-bold tracking-widest opacity-60">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-2xl font-mono font-bold text-white">{value.toLocaleString()}</h3>
          <span className="text-[9px] text-slate-500 font-mono flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {trend}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Overview;

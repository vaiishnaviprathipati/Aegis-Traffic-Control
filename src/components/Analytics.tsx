import React from 'react';
import { motion } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Clock, 
  Calendar,
  Download
} from 'lucide-react';
import { Stats } from '../types';

interface AnalyticsProps {
  stats: Stats;
}

const Analytics: React.FC<AnalyticsProps> = ({ stats }) => {
  return (
    <div className="flex-1 p-8 space-y-8 overflow-y-auto custom-scrollbar">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white uppercase tracking-tight flex items-center gap-3">
            <BarChart3 className="w-7 h-7 text-neon-blue" />
            Traffic Analytics & Trends
          </h2>
          <p className="text-slate-500 text-sm mt-1">Deep insights into city-wide traffic patterns and violation metrics</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-panel-bg border border-panel-border rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-colors flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Last 24 Hours
          </button>
          <button className="px-4 py-2 bg-neon-blue/10 border border-neon-blue/30 rounded-xl text-xs font-bold uppercase tracking-widest text-neon-blue hover:bg-neon-blue/20 transition-all flex items-center gap-2">
            <Download className="w-4 h-4" /> Generate Report
          </button>
        </div>
      </header>

      {/* Analytics Grid */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-2 bg-panel-bg border border-panel-border rounded-3xl p-8 backdrop-blur-md">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-sm font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-neon-blue" />
              Detection Volume (24h)
            </h3>
            <div className="flex gap-4 text-[10px] font-mono text-slate-500">
              <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-neon-blue"></span> Total Detections</span>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.hourlyData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ color: '#00f2ff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="count" stroke="#00f2ff" fillOpacity={1} fill="url(#colorCount)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-panel-bg border border-panel-border rounded-3xl p-8 backdrop-blur-md flex flex-col">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-8 flex items-center gap-2">
            <Users className="w-4 h-4 text-neon-orange" />
            Violation Distribution
          </h3>
          <div className="flex-1 flex flex-col justify-center space-y-6">
            <DistributionItem label="Speeding" percentage={65} color="bg-neon-orange" />
            <DistributionItem label="Illegal Turn" percentage={20} color="bg-neon-blue" />
            <DistributionItem label="Red Light" percentage={10} color="bg-neon-red" />
            <DistributionItem label="Other" percentage={5} color="bg-slate-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        <div className="bg-panel-bg border border-panel-border rounded-3xl p-8 backdrop-blur-md">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-6 flex items-center gap-2">
            <Clock className="w-4 h-4 text-neon-green" />
            Peak Traffic Times
          </h3>
          <div className="space-y-4">
            <PeakTimeItem time="08:00 - 09:30" label="Morning Rush" intensity="High" color="text-neon-red" />
            <PeakTimeItem time="12:00 - 13:30" label="Lunch Period" intensity="Medium" color="text-neon-orange" />
            <PeakTimeItem time="17:00 - 18:30" label="Evening Rush" intensity="Critical" color="text-neon-red" />
          </div>
        </div>

        <div className="col-span-2 bg-panel-bg border border-panel-border rounded-3xl p-8 backdrop-blur-md">
          <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-8 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-neon-blue" />
            Weekly Comparison
          </h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { day: 'Mon', current: 4000, last: 2400 },
                { day: 'Tue', current: 3000, last: 1398 },
                { day: 'Wed', current: 2000, last: 9800 },
                { day: 'Thu', current: 2780, last: 3908 },
                { day: 'Fri', current: 1890, last: 4800 },
                { day: 'Sat', current: 2390, last: 3800 },
                { day: 'Sun', current: 3490, last: 4300 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="day" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar dataKey="current" fill="#00f2ff" radius={[4, 4, 0, 0]} />
                <Bar dataKey="last" fill="#1e293b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

function DistributionItem({ label, percentage, color }: { label: string, percentage: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-mono uppercase tracking-widest">
        <span className="text-slate-400">{label}</span>
        <span className="text-white">{percentage}%</span>
      </div>
      <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full ${color}`}
        />
      </div>
    </div>
  );
}

function PeakTimeItem({ time, label, intensity, color }: { time: string, label: string, intensity: string, color: string }) {
  return (
    <div className="flex items-center justify-between p-4 bg-black/40 rounded-2xl border border-panel-border/30">
      <div>
        <p className="text-xs font-bold text-white">{label}</p>
        <p className="text-[10px] text-slate-500 font-mono">{time}</p>
      </div>
      <div className="text-right">
        <p className={`text-[10px] font-bold uppercase tracking-widest ${color}`}>{intensity}</p>
      </div>
    </div>
  );
}

export default Analytics;

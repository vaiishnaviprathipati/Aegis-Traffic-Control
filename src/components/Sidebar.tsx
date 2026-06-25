import React from 'react';
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  AlertTriangle, 
  Car, 
  BarChart3, 
  Shield,
  LogOut,
  ChevronRight,
  Volume2,
  VolumeX
} from 'lucide-react';
import { ViewType } from '../types';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView, isMuted, setIsMuted }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
    { id: 'surveillance', label: 'Surveillance', icon: MapIcon },
    { id: 'alerts', label: 'Alert Feed', icon: AlertTriangle },
    { id: 'intelligence', label: 'Intelligence', icon: Car },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  return (
    <aside className="w-64 bg-panel-bg border-r border-panel-border flex flex-col backdrop-blur-md z-20">
      <div className="p-6 flex items-center gap-3 border-b border-panel-border">
        <div className="p-2 bg-neon-blue/10 rounded-lg border border-neon-blue/30">
          <Shield className="w-6 h-6 text-neon-blue" />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-wider text-white uppercase">
            Aegis <span className="text-neon-blue">HQ</span>
          </h1>
          <p className="text-[9px] text-slate-500 font-mono uppercase tracking-widest">Control Room v2.4</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 mt-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id as ViewType)}
              className={`w-full flex items-center justify-between p-3 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-neon-blue/10 border border-neon-blue/30 text-neon-blue' 
                  : 'text-slate-400 hover:bg-white/5 border border-transparent'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-5 h-5 ${isActive ? 'text-neon-blue' : 'group-hover:text-white'}`} />
                <span className={`text-sm font-medium ${isActive ? 'text-white' : ''}`}>{item.label}</span>
              </div>
              {isActive && <ChevronRight className="w-4 h-4" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-panel-border space-y-2">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
            isMuted 
              ? 'bg-neon-orange/10 border-neon-orange/20 text-neon-orange hover:bg-neon-orange/20' 
              : 'bg-white/5 border-transparent text-slate-400 hover:text-white hover:bg-white/10'
          }`}
        >
          <div className="flex items-center gap-3">
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            <span className="text-sm font-medium">{isMuted ? 'Muted' : 'System Sound'}</span>
          </div>
          <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-500">
            {isMuted ? 'OFF' : 'ON'}
          </span>
        </button>

        <button className="w-full flex items-center gap-3 p-3 text-slate-500 hover:text-neon-red transition-colors">
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">Log Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

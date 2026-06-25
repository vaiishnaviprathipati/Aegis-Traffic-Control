import React from 'react';
import { motion } from 'motion/react';
import { 
  Map as MapIcon, 
  Camera as CameraIcon, 
  Navigation, 
  Zap,
  Maximize2,
  Layers
} from 'lucide-react';
import { Vehicle, Camera } from '../types';

interface SurveillanceProps {
  vehicles: Vehicle[];
  cameras: Camera[];
  onVehicleSelect: (v: Vehicle) => void;
}

const Surveillance: React.FC<SurveillanceProps> = ({ vehicles, cameras, onVehicleSelect }) => {
  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <header className="p-6 border-b border-panel-border flex justify-between items-center bg-white/5">
        <div>
          <h2 className="text-xl font-bold text-white uppercase tracking-tight flex items-center gap-3">
            <MapIcon className="w-6 h-6 text-neon-blue" />
            City Surveillance Grid
          </h2>
          <p className="text-slate-500 text-xs mt-1">Active tracking of all registered and flagged vehicles</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-panel-bg border border-panel-border rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-neon-blue/10 transition-colors flex items-center gap-2">
            <Layers className="w-4 h-4" /> Layers
          </button>
          <button className="px-4 py-2 bg-panel-bg border border-panel-border rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-neon-blue/10 transition-colors flex items-center gap-2">
            <Maximize2 className="w-4 h-4" /> Fullscreen
          </button>
        </div>
      </header>

      <div className="flex-1 relative bg-[#0a0d14] m-6 rounded-2xl border border-panel-border overflow-hidden">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#00f2ff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        {/* Map Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 20 H100 M0 50 H100 M0 80 H100 M20 0 V100 M50 0 V100 M80 0 V100" stroke="currentColor" strokeWidth="0.2" className="text-neon-blue" />
          <path d="M10 10 L40 40 M60 10 L90 40 M10 90 L40 60 M60 90 L90 60" stroke="currentColor" strokeWidth="0.2" className="text-neon-blue" />
        </svg>

        {/* Cameras */}
        {cameras.map(cam => (
          <div 
            key={cam.id}
            className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center group"
            style={{ left: `${cam.coordinates.x}%`, top: `${cam.coordinates.y}%` }}
          >
            <div className="absolute inset-0 bg-neon-blue/20 rounded-full animate-ping opacity-10"></div>
            <CameraIcon className="w-5 h-5 text-neon-blue drop-shadow-[0_0_8px_rgba(0,242,255,0.8)] cursor-pointer" />
            <div className="hidden group-hover:block absolute bottom-full mb-2 px-3 py-1 bg-black/90 border border-panel-border rounded text-[10px] whitespace-nowrap z-30">
              {cam.id}: {cam.location}
            </div>
          </div>
        ))}

        {/* Vehicles */}
        {vehicles.map(v => (
          <motion.div
            key={v.id}
            layoutId={v.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute w-4 h-4 -translate-x-1/2 -translate-y-1/2 cursor-pointer group/v z-20"
            style={{ left: `${v.coordinates.x}%`, top: `${v.coordinates.y}%` }}
            onClick={() => onVehicleSelect(v)}
          >
            <div className={`absolute inset-0 rounded-full animate-pulse ${
              v.status === 'Stolen' ? 'bg-neon-red' : v.status === 'Violation' ? 'bg-neon-orange' : 'bg-neon-green'
            }`}></div>
            <div className={`absolute -inset-2 rounded-full border border-current opacity-20 ${
              v.status === 'Stolen' ? 'text-neon-red' : v.status === 'Violation' ? 'text-neon-orange' : 'text-neon-green'
            }`}></div>
            
            <div className="hidden group-hover/v:block absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-2 bg-black/95 border border-panel-border rounded-xl text-[10px] whitespace-nowrap shadow-2xl z-40">
              <p className="font-mono font-bold text-white">{v.licensePlate}</p>
              <p className="text-slate-500 uppercase mt-1">{v.speed} KM/H • {v.type}</p>
            </div>
          </motion.div>
        ))}

        {/* Map UI Overlay */}
        <div className="absolute top-6 left-6 flex flex-col gap-4">
          <div className="bg-black/60 backdrop-blur-md border border-panel-border rounded-2xl p-4 space-y-3">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Legend</h4>
            <div className="space-y-2">
              <LegendItem color="bg-neon-green" label="Normal Traffic" />
              <LegendItem color="bg-neon-orange" label="Traffic Violation" />
              <LegendItem color="bg-neon-red" label="Stolen Vehicle" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 right-6 flex flex-col gap-3">
          <MapControlButton icon={<Zap />} />
          <MapControlButton icon={<Navigation />} />
          <div className="h-px bg-panel-border w-full my-1"></div>
          <MapControlButton icon={<span className="font-bold">+</span>} />
          <MapControlButton icon={<span className="font-bold">-</span>} />
        </div>
      </div>
    </div>
  );
};

function LegendItem({ color, label }: { color: string, label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`w-2 h-2 rounded-full ${color}`}></span>
      <span className="text-[10px] text-slate-300 uppercase font-mono">{label}</span>
    </div>
  );
}

function MapControlButton({ icon }: { icon: React.ReactNode }) {
  return (
    <button className="w-10 h-10 bg-black/60 backdrop-blur-md border border-panel-border rounded-xl flex items-center justify-center hover:bg-neon-blue/20 transition-colors text-slate-400 hover:text-neon-blue">
      {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
    </button>
  );
}

export default Surveillance;

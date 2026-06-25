import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Car, 
  Search, 
  Camera as CameraIcon, 
  Navigation, 
  Info, 
  Bike, 
  Truck,
  History,
  ShieldAlert,
  MapPin,
  Activity
} from 'lucide-react';
import { Vehicle } from '../types';

interface IntelligenceProps {
  vehicles: Vehicle[];
  selectedVehicle: Vehicle | null;
  onVehicleSelect: (v: Vehicle) => void;
}

const Intelligence: React.FC<IntelligenceProps> = ({ vehicles, selectedVehicle, onVehicleSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVehicles = vehicles.filter(v => 
    v.licensePlate.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Search Sidebar */}
      <div className="w-80 border-r border-panel-border flex flex-col bg-white/5">
        <div className="p-6 border-b border-panel-border">
          <h2 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Vehicle Registry</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search Plate / Location..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/40 border border-panel-border rounded-xl py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-neon-blue transition-colors"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          {filteredVehicles.map(v => (
            <button
              key={v.id}
              onClick={() => onVehicleSelect(v)}
              className={`w-full p-4 rounded-xl border transition-all text-left ${
                selectedVehicle?.id === v.id 
                  ? 'bg-neon-blue/10 border-neon-blue/40' 
                  : 'bg-black/20 border-panel-border/30 hover:bg-white/5'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-sm font-mono font-bold text-white tracking-widest">{v.licensePlate}</span>
                <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${
                  v.status === 'Stolen' ? 'bg-neon-red/20 text-neon-red' : 'bg-neon-green/20 text-neon-green'
                }`}>
                  {v.status.toUpperCase()}
                </span>
              </div>
              <p className="text-[10px] text-slate-500 uppercase">{v.type} • {v.location}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Detail View */}
      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        {selectedVehicle ? (
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            key={selectedVehicle.id}
            className="max-w-4xl mx-auto space-y-8"
          >
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-mono font-bold text-white tracking-tighter">{selectedVehicle.licensePlate}</h1>
                <div className="flex items-center gap-4 mt-2">
                  <span className="px-3 py-1 bg-neon-blue/10 border border-neon-blue/30 rounded-lg text-xs text-neon-blue font-bold uppercase tracking-widest">
                    {selectedVehicle.type}
                  </span>
                  <span className="text-slate-500 text-sm font-mono">ID: {selectedVehicle.id}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="px-6 py-3 bg-neon-blue/10 border border-neon-blue/30 rounded-xl text-xs font-bold uppercase tracking-widest text-neon-blue hover:bg-neon-blue/20 transition-all">
                  Full History
                </button>
                <button className="px-6 py-3 bg-neon-red/10 border border-neon-red/30 rounded-xl text-xs font-bold uppercase tracking-widest text-neon-red hover:bg-neon-red/20 transition-all">
                  Flag Vehicle
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="col-span-2 aspect-video bg-[#0a0d14] rounded-3xl border border-panel-border flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/10 to-transparent"></div>
                {selectedVehicle.type === 'Car' && <Car className="w-32 h-32 text-neon-blue/40" />}
                {selectedVehicle.type === 'Bike' && <Bike className="w-32 h-32 text-neon-blue/40" />}
                {selectedVehicle.type === 'Truck' && <Truck className="w-32 h-32 text-neon-blue/40" />}
                <div className="absolute top-6 left-6 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-neon-red animate-pulse"></div>
                  <span className="text-[10px] font-mono text-neon-red uppercase font-bold">Live AI Feed</span>
                </div>
              </div>
              <div className="space-y-4">
                <InfoCard label="Current Speed" value={`${selectedVehicle.speed} KM/H`} icon={<Activity />} color={selectedVehicle.speed > 100 ? 'text-neon-red' : 'text-neon-green'} />
                <InfoCard label="Last Location" value={selectedVehicle.location} icon={<MapPin />} />
                <InfoCard label="Status" value={selectedVehicle.status} icon={<ShieldAlert />} color={selectedVehicle.status === 'Stolen' ? 'text-neon-red' : 'text-neon-green'} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div className="bg-panel-bg border border-panel-border rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                  <History className="w-4 h-4 text-neon-blue" />
                  Detection History
                </h3>
                <div className="space-y-4">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between p-3 bg-black/40 rounded-xl border border-panel-border/30">
                      <div>
                        <p className="text-xs font-bold text-white">Zone {i * 4} - North Intersection</p>
                        <p className="text-[10px] text-slate-500 uppercase">Camera {i}0{i}</p>
                      </div>
                      <p className="text-[10px] font-mono text-slate-400">12:4{i}:22</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-panel-bg border border-panel-border rounded-2xl p-6">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6 flex items-center gap-2">
                  <Navigation className="w-4 h-4 text-neon-blue" />
                  Route Prediction
                </h3>
                <div className="h-40 bg-black/40 rounded-xl border border-panel-border/30 flex items-center justify-center text-slate-600">
                  <p className="text-[10px] font-mono uppercase tracking-widest">Calculating trajectory...</p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-600 gap-4 opacity-50">
            <Search className="w-20 h-20" />
            <p className="text-xl font-mono uppercase tracking-widest">Select a vehicle to begin investigation</p>
          </div>
        )}
      </div>
    </div>
  );
};

function InfoCard({ label, value, icon, color }: { label: string, value: string, icon: React.ReactNode, color?: string }) {
  return (
    <div className="p-4 bg-panel-bg border border-panel-border rounded-2xl flex items-center gap-4">
      <div className="p-2 bg-white/5 rounded-lg text-slate-400">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-5 h-5' })}
      </div>
      <div>
        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{label}</p>
        <p className={`text-sm font-bold ${color || 'text-white'}`}>{value}</p>
      </div>
    </div>
  );
}

export default Intelligence;

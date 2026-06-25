import React, { useState, useEffect } from 'react';
import { 
  Vehicle, 
  Alert, 
  Camera, 
  Stats, 
  VehicleStatus, 
  VehicleType,
  ViewType
} from './types';

// Components
import Sidebar from './components/Sidebar';
import Overview from './components/Overview';
import Surveillance from './components/Surveillance';
import Alerts from './components/Alerts';
import Intelligence from './components/Intelligence';
import Analytics from './components/Analytics';

// Mock Data Generators
const generateLicensePlate = () => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  return `${letters[Math.floor(Math.random() * 26)]}${letters[Math.floor(Math.random() * 26)]}${numbers[Math.floor(Math.random() * 10)]}${numbers[Math.floor(Math.random() * 10)]} ${letters[Math.floor(Math.random() * 26)]}${letters[Math.floor(Math.random() * 26)]}`;
};

const LOCATIONS = ["Downtown Ave", "Harbor Bridge", "Sunset Blvd", "Industrial Way", "Central Park East", "Airport Rd", "University Dr"];

const INITIAL_CAMERAS: Camera[] = [
  { id: 'CAM-001', location: 'Downtown Ave', coordinates: { x: 20, y: 30 }, status: 'active' },
  { id: 'CAM-002', location: 'Harbor Bridge', coordinates: { x: 70, y: 20 }, status: 'active' },
  { id: 'CAM-003', location: 'Sunset Blvd', coordinates: { x: 40, y: 60 }, status: 'active' },
  { id: 'CAM-004', location: 'Industrial Way', coordinates: { x: 80, y: 70 }, status: 'active' },
  { id: 'CAM-005', location: 'Airport Rd', coordinates: { x: 15, y: 80 }, status: 'active' },
];

const INITIAL_HOURLY_DATA = [
  { time: '00:00', count: 120 }, { time: '02:00', count: 80 }, { time: '04:00', count: 60 },
  { time: '06:00', count: 240 }, { time: '08:00', count: 850 }, { time: '10:00', count: 620 },
  { time: '12:00', count: 740 }, { time: '14:00', count: 580 }, { time: '16:00', count: 920 },
  { time: '18:00', count: 1100 }, { time: '20:00', count: 450 }, { time: '22:00', count: 280 },
];

export default function App() {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [stats, setStats] = useState<Stats>({
    totalDetected: 1248,
    totalViolations: 42,
    stolenDetected: 3,
    accidentsDetected: 1,
    hourlyData: INITIAL_HOURLY_DATA
  });

  const isMutedRef = React.useRef(isMuted);

  // Synchronize ref with state
  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const playAlertSound = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const playTone = (time: number, frequency: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(frequency, time);
        
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.12, time + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        osc.start(time);
        osc.stop(time + duration);
      };

      const now = ctx.currentTime;
      playTone(now, 987.77, 0.12); // B5
      playTone(now + 0.10, 1174.66, 0.20); // D6
    } catch (error) {
      console.error('Audio play error:', error);
    }
  };

  // Simulation loop
  useEffect(() => {
    const vehicleInterval = setInterval(() => {
      const newVehicle: Vehicle = {
        id: Math.random().toString(36).substr(2, 9),
        type: (['Bike', 'Car', 'Truck'] as VehicleType[])[Math.floor(Math.random() * 3)],
        licensePlate: generateLicensePlate(),
        speed: Math.floor(Math.random() * 120) + 20,
        location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
        status: 'Normal',
        lastDetected: new Date().toLocaleTimeString(),
        coordinates: { x: Math.random() * 100, y: Math.random() * 100 }
      };

      // Randomly assign violations or stolen status
      const rand = Math.random();
      if (rand > 0.95) {
        newVehicle.status = 'Stolen';
        addAlert('Stolen', newVehicle);
        setStats(prev => ({ ...prev, stolenDetected: prev.stolenDetected + 1 }));
      } else if (newVehicle.speed > 100) {
        newVehicle.status = 'Violation';
        addAlert('Speed', newVehicle);
        setStats(prev => ({ ...prev, totalViolations: prev.totalViolations + 1 }));
      }

      setVehicles(prev => [newVehicle, ...prev].slice(0, 50));
      setStats(prev => ({ ...prev, totalDetected: prev.totalDetected + 1 }));
      
      // Occasionally trigger an accident alert
      if (Math.random() > 0.99) {
        addAlert('Accident', newVehicle);
        setStats(prev => ({ ...prev, accidentsDetected: prev.accidentsDetected + 1 }));
      }
    }, 3000);

    return () => clearInterval(vehicleInterval);
  }, []);

  const addAlert = (type: Alert['type'], vehicle: Vehicle) => {
    const newAlert: Alert = {
      id: Math.random().toString(36).substr(2, 9),
      type,
      licensePlate: vehicle.licensePlate,
      cameraId: `CAM-00${Math.floor(Math.random() * 5) + 1}`,
      location: vehicle.location,
      timestamp: new Date().toLocaleTimeString(),
      severity: type === 'Stolen' || type === 'Accident' ? 'high' : 'medium'
    };
    setAlerts(prev => [newAlert, ...prev].slice(0, 30));

    // Play subtle audio if high severity and not muted
    if (newAlert.severity === 'high' && !isMutedRef.current) {
      playAlertSound();
    }
  };

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Overview stats={stats} recentVehicles={vehicles} recentAlerts={alerts} />;
      case 'surveillance':
        return <Surveillance vehicles={vehicles} cameras={INITIAL_CAMERAS} onVehicleSelect={(v) => { setSelectedVehicle(v); setActiveView('intelligence'); }} />;
      case 'alerts':
        return <Alerts alerts={alerts} />;
      case 'intelligence':
        return <Intelligence vehicles={vehicles} selectedVehicle={selectedVehicle} onVehicleSelect={setSelectedVehicle} />;
      case 'analytics':
        return <Analytics stats={stats} />;
      default:
        return <Overview stats={stats} recentVehicles={vehicles} recentAlerts={alerts} />;
    }
  };

  return (
    <div className="h-screen w-screen flex bg-[#05070a] overflow-hidden">
      <div className="scanline"></div>
      <Sidebar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        isMuted={isMuted} 
        setIsMuted={setIsMuted} 
      />
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {renderView()}
      </main>
    </div>
  );
}

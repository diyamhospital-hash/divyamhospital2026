import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, ClipboardList, User, Bell, Menu, 
  Search, Activity, Calendar, Droplets, HeartPulse, 
  LucideIcon, ChevronRight, FileText, Pill, Map, 
  Phone, Star, Zap, Stethoscope, ShieldCheck, Users
} from 'lucide-react';
import { cn } from '../lib/utils';

interface NavItemProps {
  icon: LucideIcon;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const MobileNavLink = ({ icon: Icon, label, isActive, onClick }: NavItemProps) => (
  <button
    onClick={onClick}
    className="relative flex flex-col items-center justify-center flex-1 h-full pt-1"
  >
    <motion.div
      animate={{
        y: isActive ? -12 : 0,
        scale: isActive ? 1.1 : 1,
      }}
      className={cn(
        "p-2 rounded-2xl transition-all duration-300",
        isActive ? "nm-flat shadow-[0_0_15px_rgba(16,185,129,0.4)] text-hospital-green" : "text-gray-600"
      )}
    >
      <Icon size={24} />
    </motion.div>
    <AnimatePresence>
      {isActive && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: -2 }}
          exit={{ opacity: 0, y: 10 }}
          className="text-[9px] font-black tracking-tighter text-hospital-green-dark absolute bottom-2"
        >
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  </button>
);

const ServiceCircle = ({ icon: Icon, label }: { icon: LucideIcon; label: string }) => (
  <div className="flex flex-col items-center gap-2">
    <motion.button 
      whileTap={{ scale: 0.9 }}
      className="w-16 h-16 nm-inset rounded-2xl flex items-center justify-center text-hospital-green bg-nm-bg/50"
    >
      <Icon size={28} />
    </motion.button>
    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tight">{label}</span>
  </div>
);

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState('home');

  return (
    <div className="max-w-[430px] mx-auto bg-nm-bg min-h-screen relative shadow-2xl flex flex-col font-sans overflow-hidden border-x border-white/5 pb-24">
      {/* Native Header */}
      <header className="px-6 pt-10 pb-6 flex items-center justify-between sticky top-0 bg-nm-bg/80 backdrop-blur-lg z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 nm-inset rounded-xl flex items-center justify-center text-hospital-green font-black shadow-lg">
            D
          </div>
          <h1 className="text-xl font-black text-glossy tracking-tighter italic">Divyam Premium</h1>
        </div>
        <div className="flex gap-4">
          <motion.button whileTap={{ scale: 0.9 }} className="p-2 text-gray-400">
            <Search size={22} />
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }} className="p-2 text-gray-400 relative">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white" />
          </motion.button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 overflow-y-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="nm-flat rounded-[40px] p-8 mb-8 relative overflow-hidden flashing-border"
        >
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-hospital-green/10 text-hospital-green-light px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-tighter">Premium Care</span>
              <span className="text-gray-500 font-bold text-[9px]">📍 Bikaner</span>
            </div>
            <h2 className="text-3xl font-black text-white leading-none mb-3 italic tracking-tighter">Futuristic <br /><span className="text-glossy font-black">Medicine.</span></h2>
            <p className="text-xs text-gray-500 font-bold leading-relaxed mb-6">Experience Bikaner's first 3D holographic medical hub.</p>
            <motion.a 
              href="tel:9413912974"
              whileTap={{ scale: 0.95 }}
              className="nm-flat inline-flex items-center gap-2 px-8 py-3 rounded-2xl text-xs font-black text-hospital-green border border-hospital-green/20 italic"
            >
              <Phone size={14} /> Call Specialist
            </motion.a>
          </div>
          <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-hospital-green/5 blur-3xl rounded-full" />
        </motion.div>

        {/* Quick Access */}
        <div className="flex justify-between px-2 mb-10">
          <ServiceCircle icon={Stethoscope} label="Force" />
          <ServiceCircle icon={Pill} label="Pharmacy" />
          <ServiceCircle icon={Activity} label="Status" />
          <ServiceCircle icon={Map} label="360 Tour" />
        </div>

        {/* Sections */}
        <div className="space-y-6 px-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-black text-white italic">Elite Services</h3>
            <ChevronRight size={18} className="text-gray-400" />
          </div>

          <motion.div className="nm-inset p-6 rounded-3xl flex gap-4 items-center flashing-border bg-gradient-to-r from-nm-bg to-black/20">
            <div className="w-14 h-14 nm-flat rounded-2xl flex items-center justify-center text-yellow-500">
              <Pill size={24} />
            </div>
            <div className="flex-1">
              <h4 className="font-black text-white text-sm italic">Shubhman Pharmacy</h4>
              <p className="text-[10px] font-bold text-gray-500 tracking-wider">Premium 24/7 Med Access Force</p>
            </div>
          </motion.div>

          <motion.div className="nm-inset p-6 rounded-3xl flex gap-4 items-center">
            <div className="w-14 h-14 nm-flat rounded-2xl flex items-center justify-center text-blue-500">
              <Map size={24} />
            </div>
            <div className="flex-1">
              <h4 className="font-black text-white text-sm italic">360° Virtual Metaverse</h4>
              <p className="text-[10px] font-bold text-gray-500 tracking-wider">Experience the facility in 4K 3D</p>
            </div>
          </motion.div>

          {/* Quick Doctor Stats */}
          <div className="grid grid-cols-2 gap-4">
             <div className="nm-flat p-5 rounded-3xl text-center">
                <Users size={20} className="mx-auto mb-2 text-hospital-green" />
                <p className="text-lg font-black text-white leading-none italic">12k+</p>
                <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mt-1">Trust Base</p>
             </div>
             <div className="nm-flat p-5 rounded-3xl text-center">
                <Star size={20} className="mx-auto mb-2 text-yellow-500" />
                <p className="text-lg font-black text-white leading-none italic">4.8/5</p>
                <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest mt-1">Specialized</p>
             </div>
          </div>
        </div>
      </main>

      {/* Footer Nav */}
      <footer className="fixed bottom-8 left-4 right-4 z-50">
        <div className="nm-flat w-full h-18 rounded-[30px] flex items-center justify-around border border-white/5 backdrop-blur-xl bg-nm-bg/80">
          <MobileNavLink
            icon={Home}
            label="Home"
            isActive={activeTab === 'home'}
            onClick={() => setActiveTab('home')}
          />
          <MobileNavLink
            icon={ClipboardList}
            label="Records"
            isActive={activeTab === 'records'}
            onClick={() => setActiveTab('records')}
          />
          <MobileNavLink
            icon={User}
            label="IPD login"
            isActive={activeTab === 'ipd'}
            onClick={() => setActiveTab('ipd')}
          />
          <MobileNavLink
            icon={Menu}
            label="Support"
            isActive={activeTab === 'more'}
            onClick={() => setActiveTab('more')}
          />
        </div>
      </footer>
    </div>
  );
}

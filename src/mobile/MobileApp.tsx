import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'framer-motion';
import { 
  Home, ClipboardList, User, Bell, Menu, 
  Search, Activity, Calendar, Droplets, HeartPulse, 
  LucideIcon, ChevronRight, FileText, Pill, Map, 
  Phone, Star, Zap, Stethoscope, ShieldCheck, Users,
  Clock, Microscope, Smartphone, Quote, Award, Baby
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
        isActive 
          ? "nm-flat nm-glow-green text-hospital-green border border-hospital-green/20" 
          : "text-gray-600"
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
          className="text-[9px] font-black tracking-tighter text-hospital-green absolute bottom-2"
        >
          {label}
        </motion.span>
      )}
    </AnimatePresence>
  </button>
);

const ServiceCircle = ({ icon: Icon, label, color = "green" }: { icon: LucideIcon; label: string; color?: string }) => (
  <div className="flex flex-col items-center gap-3">
    <motion.button 
      whileTap={{ scale: 0.9 }}
      className={cn(
        "w-20 h-20 nm-flat rounded-[24px] flex items-center justify-center border border-white/5",
        color === "green" ? "text-hospital-green nm-glow-green" : "text-glossy-blue nm-glow-blue"
      )}
    >
      <Icon size={32} />
    </motion.button>
    <span className="text-[10px] font-black text-gray-400 uppercase tracking-tight">{label}</span>
  </div>
);

const SectionHeading = ({ title, more = false }: { title: string; more?: boolean }) => (
  <div className="flex items-center justify-between mb-8 px-2">
    <h3 className="text-2xl font-black text-white italic tracking-tighter">{title}</h3>
    {more && <span className="text-[10px] font-black text-hospital-green uppercase tracking-widest flex items-center gap-1">All <ChevronRight size={12} /></span>}
  </div>
);

export default function MobileApp() {
  const [activeTab, setActiveTab] = useState('home');
  const [isVisible, setIsVisible] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 150) {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }
  });

  return (
    <div className="max-w-[430px] mx-auto bg-nm-bg min-h-screen relative shadow-2xl flex flex-col font-sans overflow-hidden border-x border-white/5 pb-32">
      {/* Header */}
      <header className="px-6 pt-12 pb-8 flex items-center justify-between sticky top-0 bg-nm-bg/90 backdrop-blur-xl z-[60] border-b border-white/5 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 nm-inset rounded-[18px] flex items-center justify-center text-hospital-green font-black text-xl shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            D
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black text-glossy tracking-tighter italic leading-none">Divyam</h1>
            <span className="text-[8px] font-black text-hospital-green/60 uppercase tracking-[0.4em] mt-1">Multi-Specialty Hub</span>
          </div>
        </div>
        <div className="flex gap-4">
          <motion.button whileTap={{ scale: 0.9 }} className="w-12 h-12 nm-flat rounded-2xl flex items-center justify-center text-gray-400">
            <Search size={20} />
          </motion.button>
          <motion.button whileTap={{ scale: 0.9 }} className="w-12 h-12 nm-flat rounded-2xl flex items-center justify-center text-gray-400 relative">
            <Bell size={20} />
            <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-nm-bg" />
          </motion.button>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 px-5 pt-8 overflow-y-auto">
        {/* Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="nm-flat rounded-[48px] p-10 mb-12 relative overflow-hidden flashing-border group"
        >
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-hospital-green/10 text-hospital-green-light px-4 py-2 rounded-2xl text-[10px] font-black uppercase tracking-tighter border border-hospital-green/20">Elite Healthcare</span>
              <span className="text-gray-500 font-bold text-[10px] flex items-center gap-1">📍 Bikaner Rajasthan</span>
            </div>
            <h2 className="text-4xl font-black text-white leading-[0.9] mb-4 italic tracking-tighter">Healthcare <br /><span className="text-glossy">Evolved.</span></h2>
            <p className="text-sm text-gray-500 font-bold leading-relaxed mb-8 max-w-[200px]">Experience premium care with advanced 3D Metaverse diagnostics.</p>
            <div className="flex gap-4">
              <motion.a 
                href="tel:9413912974"
                whileTap={{ scale: 0.95 }}
                className="nm-btn-green flex items-center justify-center gap-2 px-10 py-4 rounded-3xl text-[11px] font-black italic tracking-widest"
              >
                <Phone size={14} className="animate-bounce" /> CALL SPECIALIST
              </motion.a>
            </div>
          </div>
          {/* Animated 3D element placeholder */}
          <div className="absolute -right-16 -bottom-16 w-64 h-64 bg-hospital-green/10 blur-[80px] rounded-full group-hover:bg-hospital-green/20 transition-all duration-700" />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -right-8 top-1/2 -translate-y-1/2 opacity-5 pointer-events-none"
          >
            <Zap size={240} />
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-6 mb-12">
          <div className="nm-inset p-8 rounded-[40px] text-center border border-white/5">
            <Users size={32} className="mx-auto mb-4 text-hospital-green nm-glow-green" />
            <h4 className="text-3xl font-black text-white italic leading-none">5k+</h4>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2">Patients</p>
          </div>
          <div className="nm-inset p-8 rounded-[40px] text-center border border-white/5">
            <Award size={32} className="mx-auto mb-4 text-glossy-gold nm-glow-gold" />
            <h4 className="text-3xl font-black text-white italic leading-none">NABH</h4>
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mt-2">Certified</p>
          </div>
        </div>

        {/* Quick Access Circles */}
        <div className="flex justify-between px-2 mb-16 overflow-x-auto pb-4 scrollbar-hide gap-8">
          <ServiceCircle icon={Baby} label="Pediatrics" />
          <ServiceCircle icon={HeartPulse} label="ICU Force" color="blue" />
          <ServiceCircle icon={Pill} label="Pharmacy" />
          <ServiceCircle icon={Microscope} label="3D Diagnostic" color="blue" />
        </div>

        {/* Services Section */}
        <div className="mb-16">
          <SectionHeading title="Elite Services" more />
          <div className="space-y-6">
            <motion.div className="nm-flat p-8 rounded-[40px] flex gap-6 items-center border border-white/5">
              <div className="w-16 h-16 nm-inset rounded-[20px] flex items-center justify-center text-glossy-blue nm-glow-blue">
                <Pill size={32} />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-black text-white italic">Shubhman Pharmacy</h4>
                <p className="text-[10px] font-bold text-gray-500 leading-relaxed tracking-wider">Premium 24/7 Access to Authentic Medicines & Surgical Force.</p>
              </div>
            </motion.div>

            <motion.div className="nm-flat p-8 rounded-[40px] flex gap-6 items-center border border-white/5">
              <div className="w-16 h-16 nm-inset rounded-[20px] flex items-center justify-center text-hospital-green nm-glow-green">
                <Map size={32} />
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-black text-white italic">360° Virtual Metaverse</h4>
                <p className="text-[10px] font-bold text-gray-500 leading-relaxed tracking-wider">Interact with our facility in immersive high-fidelity 4K 3D.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Specialists */}
        <div className="mb-16">
          <SectionHeading title="Top Specialists" />
          <div className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide px-2">
            {[
              { name: "Dr. MG Choudhary", role: "Child Specialist", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=MG" },
              { name: "Dr. Shahana Chandad", role: "Gynecologist", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Shahana" },
              { name: "Dr. Nisha Choudhary", role: "Dental Surgeon", img: "https://api.dicebear.com/7.x/avataaars/svg?seed=Nisha" }
            ].map((doc, idx) => (
              <motion.div 
                key={idx}
                whileTap={{ scale: 0.98 }}
                className="nm-flat min-w-[280px] p-8 rounded-[48px] border border-white/5 relative overflow-hidden"
              >
                <div className="w-32 h-32 nm-inset rounded-[32px] p-2 mb-6 mx-auto">
                  <img src={doc.img} alt={doc.name} className="w-full h-full object-cover rounded-[28px] bg-nm-bg shadow-inner" />
                </div>
                <div className="text-center">
                  <h4 className="text-xl font-black text-white italic">{doc.name}</h4>
                  <p className="text-[10px] font-black text-hospital-green uppercase tracking-[0.2em] mt-2">{doc.role}</p>
                  <div className="flex justify-center gap-1 mt-6 text-glossy-gold">
                    {[...Array(5)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Emergency Response Stats */}
        <div className="mb-16">
          <div className="nm-inset p-10 rounded-[48px] bg-gradient-to-br from-nm-bg to-black/40 border border-white/5">
             <div className="flex items-center justify-between mb-8">
                <div className="w-14 h-14 nm-flat rounded-2xl flex items-center justify-center text-glossy-red">
                  <Zap size={28} />
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Rapid Force</p>
                  <p className="text-2xl font-black text-white italic">8min Response</p>
                </div>
             </div>
             <p className="text-xs text-gray-400 font-bold leading-relaxed mb-8">Outfitted with global-standard critical care units and prioritized ambulance reach.</p>
             <motion.button className="w-full py-5 nm-btn-green rounded-[24px] font-black text-sm italic tracking-widest">
                ACTIVATE EMERGENCY
             </motion.button>
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-20">
          <SectionHeading title="Real Voices" />
          <motion.div className="nm-flat p-8 rounded-[40px] border border-white/5">
            <div className="flex gap-4 items-center mb-6">
              <div className="w-12 h-12 nm-inset rounded-xl flex items-center justify-center text-hospital-green">
                <Quote size={20} />
              </div>
              <div>
                <p className="text-sm font-black text-white italic">Aryan Sharma</p>
                <div className="flex gap-1 text-glossy-gold">
                  {[...Array(5)].map((_, i) => <Star key={i} size={8} fill="currentColor" />)}
                </div>
              </div>
            </div>
            <p className="text-[11px] text-gray-500 font-bold leading-loose italic">"Futuristic diagnostics and exceptionally friendly specialists. Best in Rajasthan."</p>
          </motion.div>
        </div>
      </main>

      {/* Bottom Navigation */}
      <AnimatePresence>
        {isVisible && (
          <motion.footer 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-8 left-6 right-6 z-[100]"
          >
            <div className="nm-flat w-full h-20 rounded-[40px] flex items-center justify-around border border-white/10 backdrop-blur-3xl bg-nm-bg/70 shadow-[0_20px_40px_rgba(0,0,0,0.6)]">
              <MobileNavLink
                icon={Home}
                label="Home"
                isActive={activeTab === 'home'}
                onClick={() => setActiveTab('home')}
              />
              <MobileNavLink
                icon={ClipboardList}
                label="OPD"
                isActive={activeTab === 'opd'}
                onClick={() => setActiveTab('opd')}
              />
              <MobileNavLink
                icon={User}
                label="Patient"
                isActive={activeTab === 'patient'}
                onClick={() => setActiveTab('patient')}
              />
              <MobileNavLink
                icon={Menu}
                label="Elite"
                isActive={activeTab === 'menu'}
                onClick={() => setActiveTab('menu')}
              />
            </div>
          </motion.footer>
        )}
      </AnimatePresence>
    </div>
  );
}

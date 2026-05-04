import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, Search, Home, Users, Activity, 
  Map, Phone, Pill, Clock, ChevronRight,
  Star, Stethoscope, Microscope, ShieldCheck,
  Smartphone, Share2, Award, Zap, HeartPulse
} from 'lucide-react';
import { cn } from '../lib/utils';
import ThreeScene from '../components/ThreeScene';

const NavLink = ({ label, href }: { label: string; href: string }) => (
  <motion.a
    href={href}
    whileHover={{ y: -2 }}
    className="text-gray-400 hover:text-hospital-green font-bold text-sm px-4 py-2 transition-colors"
  >
    {label}
  </motion.a>
);

const SectionTitle = ({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) => (
  <div className="text-center mb-16 px-4">
    {subtitle && (
      <span className="text-hospital-green text-[10px] font-black uppercase tracking-[0.4em] mb-4 block animate-pulse">
        {subtitle}
      </span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="text-6xl md:text-8xl font-black text-glossy leading-none italic tracking-tighter"
    >
      {children}
    </motion.h2>
  </div>
);

const Card = ({ title, desc, icon: Icon, color = "green" }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -15, scale: 1.02 }}
    className="nm-flat p-10 rounded-[50px] flashing-border border border-white/5 group"
  >
    <div className={cn(
      "w-20 h-20 rounded-[30px] flex items-center justify-center mb-8 nm-inset transition-all duration-500 group-hover:scale-110",
      color === "green" ? "text-hospital-green" : "text-blue-500"
    )}>
      <Icon size={40} />
    </div>
    <h3 className="text-2xl font-black text-white mb-4 italic">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed font-bold">{desc}</p>
  </motion.div>
);

const DoctorCard = ({ name, role, spec, image }: any) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="nm-flat p-8 rounded-[50px] border border-white/5 text-center overflow-hidden relative group"
  >
    <div className="w-full aspect-square nm-inset rounded-[40px] p-2 mb-8 overflow-hidden relative">
      <img src={image} alt={name} className="w-full h-full object-cover rounded-[35px] filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-hospital-green/20 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <h4 className="text-2xl font-black text-white italic">{name}</h4>
    <p className="text-hospital-green text-[10px] font-black uppercase tracking-[0.3em] mt-2">{role}</p>
    <p className="text-gray-500 text-xs mt-4 font-bold leading-relaxed">{spec}</p>
    
    <div className="mt-8 flex justify-center gap-4">
      <motion.button whileTap={{ scale: 0.9 }} className="p-4 nm-inset rounded-2xl text-yellow-500 hover:text-yellow-400">
        <Star size={18} fill="currentColor" />
      </motion.button>
      <motion.button whileTap={{ scale: 0.9 }} className="p-4 nm-inset rounded-2xl text-blue-500 hover:text-blue-400">
        <Share2 size={18} />
      </motion.button>
    </div>
  </motion.div>
);

export default function DesktopApp() {
  return (
    <div className="bg-nm-bg min-h-screen text-gray-200 font-sans selection:bg-hospital-green selection:text-white pb-20">
      {/* Dynamic Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-10 py-8">
        <div className="max-w-7xl mx-auto nm-flat h-24 rounded-[40px] px-12 flex items-center justify-between border border-white/5 backdrop-blur-2xl bg-nm-bg/70 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 nm-inset rounded-2xl flex items-center justify-center text-hospital-green font-black text-2xl shadow-xl shadow-hospital-green/10">
              D
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-black text-glossy leading-none tracking-tighter">Divyam Hospital</span>
              <span className="text-[10px] font-black text-hospital-green/60 uppercase tracking-[0.5em] mt-1">Multi-Specialty Excellence</span>
            </div>
          </div>
          
          <div className="hidden xl:flex items-center gap-4">
            <NavLink label="Experience" href="#" />
            <NavLink label="Expert Team" href="#team" />
            <NavLink label="Pharmacy" href="#pharmacy" />
            <NavLink label="3D Virtual View" href="#tour" />
            <NavLink label="Elite Contact" href="#contact" />
          </div>

          <div className="flex items-center gap-6">
            <motion.a 
              href="tel:9413912974"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3 px-8 py-4 nm-flat rounded-2xl text-red-500 font-black text-xs hover:text-red-400 transition-all flashing-border group"
            >
              <Phone size={18} className="group-hover:animate-bounce" />
              EMERGENCY: 94139-12974
            </motion.a>
          </div>
        </div>
      </nav>

      {/* Modern Hero Section */}
      <section className="pt-56 pb-32 px-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-16 items-center">
          <div className="col-span-7 relative z-10">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="nm-inset inline-flex items-center gap-3 px-6 py-3 rounded-full mb-10 border border-white/5"
            >
              <Zap size={16} className="text-hospital-green animate-pulse" />
              <span className="text-[11px] font-black text-hospital-green uppercase tracking-[0.4em]">The Future of Medicine in Bikaner</span>
            </motion.div>
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-8xl font-black leading-[0.85] mb-10 italic"
            >
              Advanced <br />
              Technologies <br />
              <span className="text-glossy underline decoration-hospital-green/20 decoration-[16px] underline-offset-[20px]">One Roof.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-2xl text-gray-400 font-bold leading-relaxed max-w-2xl mb-12"
            >
              Experience a world where multi-specialty expertise meets elite 3D diagnostics. Divyam Hospital: Redefining care with precision and passion.
            </motion.p>
            <div className="flex gap-8">
              <motion.a 
                href="tel:9413912974"
                whileHover={{ scale: 1.05, y: -5 }}
                className="nm-flat px-16 py-6 rounded-[30px] font-black text-xl bg-hospital-green text-white shadow-[0_0_50px_rgba(16,185,129,0.3)] tracking-widest uppercase italic flex items-center justify-center"
              >
                Call Speciality
              </motion.a>
              <motion.button 
                whileHover={{ scale: 1.05, y: -5 }}
                className="nm-flat px-16 py-6 rounded-[30px] font-black text-xl text-white border border-white/10 tracking-widest uppercase italic"
              >
                Experience Tour
              </motion.button>
            </div>
          </div>
          <div className="col-span-5 h-[700px] relative">
            <div className="absolute inset-0 nm-flat rounded-[80px] overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)]">
              <ThreeScene />
            </div>
            {/* Glossy Overlay Badge */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 nm-flat p-8 rounded-[40px] border border-white/10 bg-nm-bg/40 backdrop-blur-xl z-20"
            >
              <Award size={48} className="text-yellow-500 mb-4" />
              <p className="font-black text-white italic leading-none">Best Hospital</p>
              <p className="text-[10px] font-black text-hospital-green uppercase tracking-widest mt-2">Bikaner Region 2023</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Expert Team Force */}
      <section className="py-40 px-10" id="team">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Visionary Specialists">The Expert Force</SectionTitle>
          <div className="grid grid-cols-4 gap-10">
            <DoctorCard name="Dr. MG Choudhary" role="Child Specialist" spec="MBBS, MD (Pediatrics) - 15+ Yrs Exp" image="https://api.dicebear.com/7.x/avataaars/svg?seed=Doc1" />
            <DoctorCard name="Dr. Shahana Chandad" role="Gynecologist" spec="MBBS, MS (OBG) - Maternity Specialist" image="https://api.dicebear.com/7.x/avataaars/svg?seed=Doc2" />
            <DoctorCard name="Dr. Nisha Choudhary" role="Dental Surgeon" spec="BDS, MDS (Prosthodontics)" image="https://api.dicebear.com/7.x/avataaars/svg?seed=Doc3" />
            <DoctorCard name="Dr. Rahul Gahlot" role="Oral Surgeon" spec="BDS, MDS (Oral & Maxillofacial)" image="https://api.dicebear.com/7.x/avataaars/svg?seed=Doc4" />
          </div>
        </div>
      </section>

      {/* Shubhman Pharmacy */}
      <section className="py-40 px-10 relative overflow-hidden" id="pharmacy">
        <div className="max-w-7xl mx-auto nm-flat rounded-[80px] p-24 flex gap-24 items-center border border-white/5 flashing-border bg-gradient-to-br from-nm-bg to-black/40">
          <div className="flex-1">
            <div className="w-24 h-24 nm-inset rounded-[35px] flex items-center justify-center text-hospital-green mb-10 shadow-inner">
              <Pill size={48} />
            </div>
            <h2 className="text-7xl font-black text-glossy mb-10 italic leading-[0.9]">Shubhman <br />Pharmacy</h2>
            <p className="text-gray-400 font-bold mb-12 leading-relaxed text-xl max-w-md">
              A premium in-house pharmacy hub serving authentic medical supplies and precision surgical components 24/7.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="nm-inset p-8 rounded-[40px] border border-white/5">
                <ShieldCheck className="text-hospital-green mb-4" size={32} />
                <p className="font-black text-white text-lg italic">Certifed Drugs</p>
                <p className="text-[10px] text-gray-500 font-bold mt-2 tracking-widest">100% AUTHENTICITY</p>
              </div>
              <div className="nm-inset p-8 rounded-[40px] border border-white/5">
                <Clock className="text-blue-500 mb-4" size={32} />
                <p className="font-black text-white text-lg italic">Instant Supply</p>
                <p className="text-[10px] text-gray-500 font-bold mt-2 tracking-widest">24/7 AVAILABILITY</p>
              </div>
            </div>
          </div>
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex-1 aspect-square nm-inset rounded-[60px] flex items-center justify-center overflow-hidden group border border-white/5 relative"
          >
            <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800" alt="Pharmacy" className="w-full h-full object-cover opacity-30 group-hover:opacity-100 transition-all duration-1000 scale-125" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="w-64 h-64 border-2 border-hospital-green/20 rounded-full border-dashed" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 360° Virtual Metaverse Tour */}
      <section className="py-40 px-10" id="tour">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Interactive Visualization">360° Virtual Metaverse</SectionTitle>
          <div className="nm-flat rounded-[80px] h-[750px] relative overflow-hidden group border border-white/10 p-4 bg-white/5">
            <div className="w-full h-full rounded-[60px] overflow-hidden relative nm-inset">
              <div className="absolute inset-0 bg-gradient-to-t from-nm-bg via-transparent to-transparent z-10 pointer-events-none" />
              <div className="absolute top-10 left-10 z-20 nm-flat px-6 py-3 rounded-full border border-white/10 bg-nm-bg/40 backdrop-blur-md">
                <p className="text-[11px] font-black text-hospital-green uppercase tracking-[0.3em] flex items-center gap-2">
                  <Activity size={14} className="animate-pulse" /> Live 360° Interaction
                </p>
              </div>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3564.5!2d73.3119!3d28.0076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDA0JzI3LjQiTiA3M8KwMTgnNDIuOCJF!5e0!3m2!1sen!2sin" 
                className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 opacity-60"
                style={{ border: 0 }}
              />
              <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="nm-flat p-12 rounded-full border border-white/20">
                  <Map size={80} className="text-hospital-green animate-bounce" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure */}
      <section className="py-40 px-10 bg-nm-bg/30">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Premium Infrastructure">Modern Equipment Hub</SectionTitle>
          <div className="grid grid-cols-3 gap-10">
            <Card title="AC ICU & Wards" desc="Multi-monitor specialized units with 24/7 dedicated nursing staff force." icon={HeartPulse} />
            <Card title="Diagnostics" desc="Elite 3D CT, MRI, and Pathology hub with same-day digital report delivery." icon={Microscope} />
            <Card title="Emergency 24/7" desc="Global standard critical care and rapid ambulance reach within 8 minutes." icon={Zap} />
          </div>
        </div>
      </section>

      {/* Elite Contact & Inquiry */}
      <section className="py-40 px-10 relative overflow-hidden" id="contact">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-20 items-center">
          <div className="col-span-5">
            <h2 className="text-7xl font-black text-glossy italic leading-[0.9] mb-12">Connect <br />Expertly.</h2>
            <div className="space-y-8">
              <div className="nm-flat p-10 rounded-[40px] border border-white/5 flex items-center gap-8 group">
                <div className="w-16 h-16 nm-inset rounded-2xl flex items-center justify-center text-hospital-green group-hover:scale-110 transition-transform">
                  <Map size={32} />
                </div>
                <div>
                  <p className="text-white font-black text-xl italic leading-none">Mahabalipuram</p>
                  <p className="text-[11px] text-gray-500 font-black tracking-[0.4em] mt-3">NOKHA ROAD, BIKANER</p>
                </div>
              </div>
              <div className="nm-flat p-10 rounded-[40px] border border-white/5 flex items-center gap-8 group">
                <div className="w-16 h-16 nm-inset rounded-2xl flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
                  <Smartphone size={32} />
                </div>
                <div>
                  <p className="text-white font-black text-xl italic leading-none">94139-12974</p>
                  <p className="text-[11px] text-gray-500 font-black tracking-[0.4em] mt-3">PREMIUM DIRECT LINE</p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-7">
            <div className="nm-flat p-16 rounded-[70px] border border-white/10 relative overflow-hidden bg-gradient-to-br from-nm-bg/40 to-black/20">
              <h3 className="text-3xl font-black text-white italic mb-10">Premium Inquiry Desk</h3>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <input type="text" placeholder="Your Name" className="nm-inset rounded-2xl px-8 py-5 bg-transparent border-none text-white outline-none font-bold placeholder:text-gray-600 focus:shadow-hospital-green/20" />
                <input type="tel" placeholder="Mobile" className="nm-inset rounded-2xl px-8 py-5 bg-transparent border-none text-white outline-none font-bold placeholder:text-gray-600 focus:shadow-hospital-green/20" />
              </div>
              <textarea placeholder="Direct message to specialists..." className="w-full nm-inset rounded-3xl px-8 py-6 bg-transparent border-none text-white outline-none font-bold h-48 placeholder:text-gray-600 focus:shadow-hospital-green/20 mb-10" />
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full nm-flat py-6 rounded-3xl font-extrabold text-lg uppercase tracking-[0.3em] bg-hospital-green text-white shadow-[0_20px_50px_rgba(16,185,129,0.3)] italic"
              >
                Launch Inquiry
              </motion.button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-10 border-t border-white/5 bg-black/20 overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <div className="flex items-center gap-12 mb-16 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
            <div className="flex items-center gap-3"><ShieldCheck size={24} /><span className="font-black text-xs uppercase tracking-widest">ISO Certified</span></div>
            <div className="flex items-center gap-3"><Award size={24} /><span className="font-black text-xs uppercase tracking-widest">Premium Quality</span></div>
            <div className="flex items-center gap-3"><Users size={24} /><span className="font-black text-xs uppercase tracking-widest">Patient Trust</span></div>
          </div>
          
          <div className="text-center">
            <h4 className="text-glossy font-black italic text-2xl tracking-tighter mb-4">Divyam Hospital Group</h4>
            <p className="text-gray-600 font-black text-[10px] tracking-[0.6em] uppercase">Premium Healthcare Force • Bikaner • Rajasthan</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

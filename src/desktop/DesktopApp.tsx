import React from 'react';
import { motion } from 'framer-motion';
import { 
  Bell, Search, Home, Users, Activity, 
  Map, Phone, Pill, Clock, ChevronRight,
  Star, Stethoscope, Microscope, ShieldCheck,
  Smartphone, Share2, Award, Zap, HeartPulse,
  Brain, Eye, Baby, Smile, Syringe, Building2, Quote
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

const SectionTitle = ({ children, subtitle, center = true }: { children: React.ReactNode; subtitle?: string; center?: boolean }) => (
  <div className={cn("mb-16 px-4", center ? "text-center" : "text-left")}>
    {subtitle && (
      <span className="text-hospital-green text-[10px] font-black uppercase tracking-[0.4em] mb-4 block animate-pulse">
        {subtitle}
      </span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-6xl md:text-7xl font-black text-glossy leading-tight italic tracking-tighter"
    >
      {children}
    </motion.h2>
  </div>
);

const ServiceCard = ({ title, desc, icon: Icon, color = "green" }: any) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    whileHover={{ y: -15, scale: 1.02 }}
    className="nm-flat p-10 rounded-[50px] flashing-border border border-white/5 group relative overflow-hidden"
  >
    <div className={cn(
      "w-20 h-20 rounded-[30px] flex items-center justify-center mb-8 nm-inset transition-all duration-500 group-hover:scale-110",
      color === "green" ? "text-hospital-green nm-glow-green" : "text-blue-500 nm-glow-blue"
    )}>
      <Icon size={40} />
    </div>
    <h3 className="text-2xl font-black text-white mb-4 italic">{title}</h3>
    <p className="text-gray-500 text-sm leading-relaxed font-bold">{desc}</p>
    
    {/* Decorative background icon */}
    <Icon className="absolute -right-8 -bottom-8 text-white/5 opacity-0 group-hover:opacity-10 transition-opacity" size={120} />
  </motion.div>
);

const DoctorCard = ({ name, role, spec, image, rating = 5 }: any) => (
  <motion.div
    whileHover={{ y: -10 }}
    className="nm-flat p-8 rounded-[50px] border border-white/5 text-center overflow-hidden relative group"
  >
    <div className="w-full aspect-[4/5] nm-inset rounded-[40px] p-2 mb-8 overflow-hidden relative">
      <img 
        src={image} 
        alt={name} 
        className="w-full h-full object-cover rounded-[35px] transition-all duration-700 group-hover:scale-110" 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-nm-bg via-transparent to-transparent opacity-60" />
    </div>
    <h4 className="text-2xl font-black text-white italic">{name}</h4>
    <p className="text-hospital-green text-[10px] font-black uppercase tracking-[0.3em] mt-2">{role}</p>
    <p className="text-gray-500 text-xs mt-4 font-bold leading-relaxed px-4">{spec}</p>
    
    <div className="mt-8 flex justify-center gap-4">
      <div className="flex gap-1 text-glossy-gold">
        {[...Array(rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
      </div>
    </div>

    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="mt-8 w-full py-4 nm-btn-green rounded-2xl font-black text-[10px] uppercase tracking-widest italic"
    >
      Book Consultation
    </motion.button>
  </motion.div>
);

const ReviewCard = ({ name, comment, rating, date }: any) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="nm-flat p-10 rounded-[40px] border border-white/5"
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="w-14 h-14 nm-inset rounded-2xl flex items-center justify-center text-hospital-green">
        <Quote size={24} />
      </div>
      <div>
        <p className="text-white font-black italic">{name}</p>
        <div className="flex gap-1 text-glossy-gold">
          {[...Array(rating)].map((_, i) => <Star key={i} size={10} fill="currentColor" />)}
        </div>
      </div>
    </div>
    <p className="text-gray-500 font-bold text-sm leading-loose">"{comment}"</p>
    <p className="text-[10px] text-gray-700 font-black mt-6 tracking-widest">{date}</p>
  </motion.div>
);

const StatCard = ({ icon: Icon, value, label, color }: any) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="nm-flat p-8 rounded-[40px] flex flex-col items-center text-center border border-white/5"
  >
    <div className={cn("w-16 h-16 nm-inset rounded-2xl flex items-center justify-center mb-6", color)}>
      <Icon size={32} />
    </div>
    <h3 className="text-4xl font-black text-white italic mb-2">{value}</h3>
    <p className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em]">{label}</p>
  </motion.div>
);

export default function DesktopApp() {
  return (
    <div className="bg-nm-bg min-h-screen text-gray-200 font-sans selection:bg-hospital-green selection:text-white pb-20">
      {/* Navigation */}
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
            <NavLink label="About" href="#about" />
            <NavLink label="Specialists" href="#team" />
            <NavLink label="Services" href="#services" />
            <NavLink label="Pharmacy" href="#pharmacy" />
            <NavLink label="Reviews" href="#reviews" />
            <NavLink label="Contact" href="#contact" />
          </div>

          <div className="flex items-center gap-6">
            <motion.a 
              href="tel:9413912974"
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-4 px-8 py-4 nm-btn-green rounded-2xl font-black text-xs group"
            >
              <Phone size={18} className="group-hover:animate-bounce" />
              EMERGENCY: 94139-12974
            </motion.a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-56 pb-32 px-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-16 items-center">
          <div className="col-span-7 relative z-10">
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="nm-inset-sm inline-flex items-center gap-3 px-6 py-3 rounded-full mb-10 border border-white/5"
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
              Healthcare <br />
              <span className="text-glossy underline decoration-hospital-green/20 decoration-[16px] underline-offset-[20px]">Redefined.</span>
            </motion.h1>
            <p className="text-2xl text-gray-400 font-bold leading-relaxed max-w-2xl mb-12">
              Bikaner's Premier Multi-Specialty Hub. Combining elite medical expertise with cutting-edge 3D diagnostic technology.
            </p>
            <div className="flex gap-8">
              <motion.button 
                whileHover={{ scale: 1.05, y: -5 }}
                className="nm-btn-green px-16 py-6 rounded-[30px] font-black text-xl tracking-widest uppercase italic shadow-2xl"
              >
                Book Visit
              </motion.button>
              <motion.a 
                href="#tour"
                whileHover={{ scale: 1.05, y: -5 }}
                className="nm-flat px-16 py-6 rounded-[30px] font-black text-xl text-white border border-white/10 tracking-widest uppercase italic"
              >
                Virtual Tour
              </motion.a>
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
              <Award size={48} className="text-glossy-gold mb-4" />
              <p className="font-black text-white italic leading-none">NABH Accredited</p>
              <p className="text-[10px] font-black text-hospital-green uppercase tracking-widest mt-2">Excellence in Care</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-4 gap-10">
          <StatCard icon={HeartPulse} value="5,000+" label="Happy Patients" color="text-glossy-red nm-glow-red" />
          <StatCard icon={Stethoscope} value="7+" label="Expert Specialists" color="text-glossy-blue nm-glow-blue" />
          <StatCard icon={Activity} value="24/7" label="Emergency Force" color="text-hospital-green nm-glow-green" />
          <StatCard icon={Clock} value="8min" label="Avg Response Time" color="text-glossy-gold nm-glow-gold" />
        </div>
      </section>

      {/* About Section */}
      <section className="py-40 px-10 relative overflow-hidden" id="about">
        <div className="max-w-7xl mx-auto grid grid-cols-2 gap-24 items-center">
          <div className="relative">
            <div className="nm-flat aspect-square rounded-[80px] overflow-hidden border border-white/10 relative z-10 group">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1000" 
                alt="Hospital Infrastructure" 
                className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-hospital-green/20 to-transparent" />
            </div>
            <div className="absolute -right-10 -bottom-10 w-48 h-48 nm-flat rounded-[40px] flex items-center justify-center border border-white/10 animate-spin-slow">
              <Building2 size={64} className="text-hospital-green" />
            </div>
          </div>
          <div>
            <SectionTitle subtitle="Our Vision" center={false}>The Hub of <br />Precision Medicine</SectionTitle>
            <p className="text-xl text-gray-400 font-bold leading-relaxed mb-10 italic">
              Divyam Hospital is more than a clinical facility; it's a sanctuary of health driven by innovation. We bring together world-class specialists and futuristic technology to provide care that is compassionate, precise, and elite.
            </p>
            <div className="space-y-6">
              {['Elite Infrastructure', 'Advanced 3D Diagnostics', '24/7 Specialized Emergency', 'Dedicated Patient Force'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 nm-inset-sm p-5 rounded-2xl border border-white/5">
                  <div className="w-8 h-8 nm-flat-sm rounded-lg flex items-center justify-center text-hospital-green">
                    <ShieldCheck size={18} />
                  </div>
                  <span className="font-black text-white italic">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-40 px-10" id="services">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Elite Expertise">World Class Services</SectionTitle>
          <div className="grid grid-cols-3 gap-10">
            <ServiceCard title="Pediatrics" desc="Comprehensive neonatal and child care under expert supervision of child specialists." icon={Baby} />
            <ServiceCard title="Gynecology" desc="Elite maternity services, fetal medicine, and advanced obstetric care for women." icon={Users} color="blue" />
            <ServiceCard title="Dental Hub" desc="Precision oral surgery, prosthodontics, and complete aesthetic dental solutions." icon={Smile} />
            <ServiceCard title="Radiology" desc="Advanced 3D diagnostics, CT scans, and high-resolution imaging hub." icon={Microscope} color="blue" />
            <ServiceCard title="ICU & Critical" desc="AC specialized units with multi-monitor systems and 24/7 nursing force." icon={HeartPulse} />
            <ServiceCard title="Advanced OT" desc="Laminar flow operation theaters equipped with cutting-edge surgical tech." icon={Syringe} color="blue" />
          </div>
        </div>
      </section>

      {/* Expert Team Force */}
      <section className="py-40 px-10" id="team">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Visionary Specialists">The Expert Force</SectionTitle>
          <div className="grid grid-cols-4 gap-8">
            <DoctorCard 
              name="Dr. MG Choudhary" 
              role="MD (Pediatrics)" 
              spec="Top Child Specialist in Bikaner with 15+ years of clinical excellence." 
              image="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400" 
            />
            <DoctorCard 
              name="Dr. Shahana Chandad" 
              role="MS (OBG)" 
              spec="Maternity & High-risk Pregnancy specialist in elite women care." 
              image="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400" 
            />
            <DoctorCard 
              name="Dr. Nisha Choudhary" 
              role="MDS (Prosthodontics)" 
              spec="Expert in aesthetic dentistry and advanced prosthetic oral solutions." 
              image="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=400" 
            />
            <DoctorCard 
              name="Dr. Rahul Gahlot" 
              role="MDS (Oral & Maxillofacial)" 
              spec="Precision Surgeon for complex facial traumas and oral surgeries." 
              image="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400" 
            />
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
                <ShieldCheck className="text-hospital-green mb-4 nm-glow-green" size={32} />
                <p className="font-black text-white text-lg italic">Certifed Drugs</p>
                <p className="text-[10px] text-gray-500 font-bold mt-2 tracking-widest">100% AUTHENTICITY</p>
              </div>
              <div className="nm-inset p-8 rounded-[40px] border border-white/5">
                <Clock className="text-glossy-blue mb-4 nm-glow-blue" size={32} />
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
              <Pill size={80} className="text-hospital-green/20 absolute" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-40 px-10" id="reviews">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Patient Feedback">Voice of Trust</SectionTitle>
          <div className="grid grid-cols-3 gap-10">
            <ReviewCard 
              name="Aryan Sharma" 
              comment="The diagnostic facility is futuristic. Got my 3D reports the same day. Dr. MG is exceptionally child-friendly." 
              rating={5} 
              date="2 weeks ago" 
            />
            <ReviewCard 
              name="Priya Solanki" 
              comment="Premium experience. The AC ICU facilities and staff care rivals the best hospitals in Jaipur or Delhi." 
              rating={5} 
              date="1 month ago" 
            />
            <ReviewCard 
              name="Rajesh Goyal" 
              comment="Best dental surgery in Bikaner. The infrastructure is top-notch and the pharmacy is 24/7 reliable." 
              rating={4} 
              date="3 months ago" 
            />
          </div>
        </div>
      </section>

      {/* 360° Virtual Metaverse Tour */}
      <section className="py-40 px-10" id="tour">
        <div className="max-w-7xl mx-auto">
          <SectionTitle subtitle="Interactive Visualization">360° Virtual Metaverse</SectionTitle>
          <div className="nm-flat rounded-[80px] h-[750px] relative overflow-hidden group border border-white/10 p-4 bg-white/5 shadow-2xl shadow-hospital-green/5">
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

      {/* Elite Contact & Inquiry */}
      <section className="py-40 px-10 relative overflow-hidden" id="contact">
        <div className="max-w-7xl mx-auto grid grid-cols-12 gap-20 items-center">
          <div className="col-span-5">
            <h2 className="text-7xl font-black text-glossy italic leading-[0.9] mb-12">Connect <br />Expertly.</h2>
            <div className="space-y-8">
              <div className="nm-flat p-10 rounded-[40px] border border-white/5 flex items-center gap-8 group">
                <div className="w-16 h-16 nm-inset rounded-2xl flex items-center justify-center text-hospital-green group-hover:scale-110 transition-transform nm-glow-green">
                  <Map size={32} />
                </div>
                <div>
                  <p className="text-white font-black text-xl italic leading-none">Mahabalipuram</p>
                  <p className="text-[11px] text-gray-500 font-black tracking-[0.4em] mt-3">NOKHA ROAD, BIKANER</p>
                </div>
              </div>
              <div className="nm-flat p-10 rounded-[40px] border border-white/5 flex items-center gap-8 group">
                <div className="w-16 h-16 nm-inset rounded-2xl flex items-center justify-center text-glossy-blue group-hover:scale-110 transition-transform nm-glow-blue">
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
            <div className="nm-flat p-16 rounded-[70px] border border-white/10 relative overflow-hidden bg-gradient-to-br from-nm-bg/40 to-black/20 flashing-border">
              <h3 className="text-3xl font-black text-white italic mb-10">Premium Inquiry Desk</h3>
              <div className="grid grid-cols-2 gap-6 mb-6">
                <input type="text" placeholder="Your Name" className="nm-inset rounded-2xl px-8 py-5 bg-transparent border-none text-white outline-none font-bold placeholder:text-gray-600 focus:shadow-hospital-green/20" />
                <input type="tel" placeholder="Mobile" className="nm-inset rounded-2xl px-8 py-5 bg-transparent border-none text-white outline-none font-bold placeholder:text-gray-600 focus:shadow-hospital-green/20" />
              </div>
              <textarea placeholder="Direct message to specialists..." className="w-full nm-inset rounded-3xl px-8 py-6 bg-transparent border-none text-white outline-none font-bold h-48 placeholder:text-gray-600 focus:shadow-hospital-green/20 mb-10" />
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full nm-btn-green py-6 rounded-3xl font-extrabold text-lg uppercase tracking-[0.3em] shadow-2xl italic"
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
            <div className="flex items-center gap-3"><ShieldCheck size={24} /><span className="font-black text-xs uppercase tracking-widest">ISO 9001:2015</span></div>
            <div className="flex items-center gap-3"><Award size={24} /><span className="font-black text-xs uppercase tracking-widest">Premium Quality</span></div>
            <div className="flex items-center gap-3"><Users size={24} /><span className="font-black text-xs uppercase tracking-widest">NABH Certified</span></div>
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

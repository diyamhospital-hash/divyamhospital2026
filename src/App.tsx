/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import DesktopApp from './desktop/DesktopApp';
import MobileApp from './mobile/MobileApp';
import { Monitor, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop');
  
  // Auto-detect view based on screen size on mount
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setView('mobile');
      } else {
        setView('desktop');
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="relative">
      {/* Platform Switcher FAB */}
      <div className="fixed bottom-10 right-10 z-[9999] flex flex-col gap-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setView(view === 'desktop' ? 'mobile' : 'desktop')}
          className="w-16 h-16 nm-btn-green rounded-full flex items-center justify-center shadow-2xl border-4 border-white"
        >
          {view === 'desktop' ? <Smartphone size={28} /> : <Monitor size={28} />}
        </motion.button>
        
        <div className="absolute right-20 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black text-hospital-green-dark border border-white whitespace-nowrap shadow-xl">
          Switch to {view === 'desktop' ? 'Mobile App' : 'Desktop Dashboard'}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          initial={{ opacity: 0, x: view === 'desktop' ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: view === 'desktop' ? 20 : -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          {view === 'desktop' ? <DesktopApp /> : <MobileApp />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

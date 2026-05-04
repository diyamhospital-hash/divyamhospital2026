/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import DesktopApp from './desktop/DesktopApp';
import MobileApp from './mobile/MobileApp';
import Loader from './components/Loader';
import { Monitor, Smartphone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [view, setView] = useState<'desktop' | 'mobile'>('desktop');
  const [loading, setLoading] = useState(true);
  
  // Auto-detect view based on screen size on mount
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setView('mobile');
      } else {
        setView('desktop');
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);

    // Simulate loading for better UX with the custom 3D loader
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" />
        ) : (
          <div key="content" className="relative">
            {/* Platform Switcher FAB */}
            <div className="fixed bottom-10 right-10 z-[9999] flex flex-col gap-4 group">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setView(view === 'desktop' ? 'mobile' : 'desktop')}
                className="w-16 h-16 nm-btn-green rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20"
              >
                {view === 'desktop' ? <Smartphone size={28} /> : <Monitor size={28} />}
              </motion.button>
              
              <div className="absolute right-20 top-1/2 -translate-y-1/2 bg-nm-bg/80 backdrop-blur-md px-4 py-2 rounded-xl text-[10px] font-black text-hospital-green border border-white/10 whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                Switch to {view === 'desktop' ? 'Mobile App' : 'Desktop Dashboard'}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {view === 'desktop' ? <DesktopApp /> : <MobileApp />}
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

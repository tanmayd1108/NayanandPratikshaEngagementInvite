/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

 import { useEffect } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { ScratchReveal } from './components/ScratchReveal';
import { Countdown } from './components/Countdown';
import { Venue } from './components/Venue';
import { Timeline } from './components/Timeline';
import { FloatingHearts } from './components/FloatingHearts';

export default function App() {
  useEffect(() => {
    // Initial celebration
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="relative overflow-x-hidden selection:bg-brand-gold/20 selection:text-brand-gold bg-white">
      <FloatingHearts />
      
      <Hero />
      
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-center py-24 bg-brand-ivory px-4"
      >
        <p className="text-3xl md:text-5xl font-serif text-neutral-800 max-w-4xl mx-auto leading-tight italic">
          “With joyful hearts, we invite you to celebrate the beginning of our forever…”
        </p>
      </motion.div>

      <Gallery />
      <ScratchReveal />
      <Countdown />
      
      {/* RSVP / Share Floating Button */}
      <div className="fixed bottom-6 right-6 z-[60] md:bottom-10 md:right-10 flex flex-col gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: 'Nayan & Pratiksha Engagement',
                text: 'You are cordially invited to celebrate the engagement of Nayan and Pratiksha!',
                url: window.location.href
              }).catch(console.error);
            } else {
              navigator.clipboard.writeText(window.location.href);
              alert('Invitation link copied to clipboard!');
            }
          }}
          className="bg-brand-gold text-white p-4 rounded-full shadow-2xl flex items-center justify-center group"
          title="Share Invitation"
        >
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap px-0 group-hover:px-2 font-medium">Share Invite</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-share-2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" x2="15.42" y1="13.51" y2="17.49"/><line x1="15.41" x2="8.59" y1="6.51" y2="10.49"/></svg>
        </motion.button>
      </div>

      <Timeline />
      <Venue />

      <footer className="py-20 bg-neutral-900 text-center text-white relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-30"></div>
        
        <div className="max-w-xl mx-auto px-4">
           <h4 className="text-2xl font-serif mb-6 text-brand-gold-light tracking-widest">#NayanPreet</h4>
           <p className="text-neutral-500 text-xs uppercase tracking-[0.4em] mb-8">Made with love ❤️ 2026</p>
           
           <div className="flex items-center justify-center gap-8 text-neutral-400">
              <a href="#" className="hover:text-brand-gold transition-colors">Invitation</a>
              <div className="w-1.5 h-1.5 bg-brand-gold rounded-full opacity-20"></div>
              <a href="#venue" className="hover:text-brand-gold transition-colors">Venue</a>
           </div>
        </div>
      </footer>

      {/* Floating Quotes */}
      <div className="fixed top-20 right-10 hidden xl:block pointer-events-none opacity-20 rotate-12">
         <p className="font-serif italic text-2xl text-brand-gold">True love stories never have endings.</p>
      </div>
      <div className="fixed bottom-20 left-10 hidden xl:block pointer-events-none opacity-20 -rotate-12">
         <p className="font-serif italic text-2xl text-brand-gold">To the moon and back.</p>
      </div>
    </main>
  );
}

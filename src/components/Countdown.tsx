import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

const TARGET_DATE = new Date('2026-06-21T00:00:00');

export const Countdown = () => {
  const [timeLeft, setTimeLeft] = useState<{ d: number; h: number; m: number; s: number }>({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = TARGET_DATE.getTime() - now.getTime();

      if (diff <= 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff / (1000 * 60 * 60)) % 24),
        m: Math.floor((diff / 1000 / 60) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const Item = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <motion.div 
        key={value}
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl md:text-6xl font-display text-brand-gold"
      >
        {value.toString().padStart(2, '0')}
      </motion.div>
      <div className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-neutral-400 mt-2">
        {label}
      </div>
    </div>
  );

  return (
    <section className="py-20 px-4 bg-brand-ivory text-center border-y border-brand-gold/10">
      <h3 className="text-sm uppercase tracking-[0.3em] text-brand-gold mb-10">Counting down to forever</h3>
      <div className="flex justify-center gap-6 md:gap-16">
        <Item value={timeLeft.d} label="Days" />
        <Item value={timeLeft.h} label="Hours" />
        <Item value={timeLeft.m} label="Minutes" />
        <Item value={timeLeft.s} label="Seconds" />
      </div>
    </section>
  );
};

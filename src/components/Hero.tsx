import { motion } from 'motion/react';
import { Heart } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="z-10"
      >
        <div className="mb-12 relative flex justify-center">
          <div className="relative w-40 h-40 flex items-center justify-center group">
            {/* Outer Decorative Rings */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border-[0.5px] border-brand-gold/30 rounded-full"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-4 border-[0.5px] border-brand-gold/20 rounded-full border-dashed"
            />
            
            {/* The Monogram */}
            <div className="relative flex items-center justify-center">
               <motion.span 
                 initial={{ x: -20, opacity: 0, rotate: -10 }}
                 animate={{ x: 0, opacity: 1, rotate: 0 }}
                 transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
                 className="text-8xl font-script text-brand-gold absolute -translate-x-4 -translate-y-2 z-10 select-none"
               >
                 N
               </motion.span>
               <motion.span 
                 initial={{ x: 20, opacity: 0, rotate: 10 }}
                 animate={{ x: 0, opacity: 1, rotate: 0 }}
                 transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
                 className="text-8xl font-script text-brand-gold absolute translate-x-4 translate-y-2 z-0 select-none"
               >
                 P
               </motion.span>
               
               {/* Elegant Ampersand overlay */}
               <motion.div
                 initial={{ opacity: 0, scale: 0 }}
                 animate={{ opacity: 1, scale: 1 }}
                 transition={{ delay: 1.5, duration: 0.5 }}
                 className="absolute z-20 bg-brand-ivory px-2 py-0.5 rounded-full border border-brand-gold/10"
               >
                 <Heart size={12} className="text-brand-gold" fill="currentColor" />
               </motion.div>
            </div>

            {/* Decorative Leaves/Twigs (SVG) */}
            <div className="absolute inset-0 opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity duration-700">
               <svg viewBox="0 0 100 100" className="w-full h-full text-brand-gold fill-current">
                  <path d="M50 5 C 60 20, 95 30, 95 50 C 95 70, 60 80, 50 95 C 40 80, 5 70, 5 50 C 5 30, 40 20, 50 5" fill="none" stroke="currentColor" strokeWidth="0.5" />
               </svg>
            </div>
            
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-brand-gold/40"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-brand-gold/40"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-brand-gold/40"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-brand-gold/40"></div>
          </div>
        </div>

        <motion.h2 
          className="text-lg md:text-xl font-medium text-brand-gold tracking-[0.3em] uppercase mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          An Engagement Celebration
        </motion.h2>

        <h1 className="text-4xl md:text-8xl font-serif text-neutral-800 mb-8 leading-tight">
          <span className="block mb-2 md:mb-0">
            <span className="block md:inline">Nayan</span>{' '}
            <span className="block md:inline">Dawande</span>
          </span>
          <span className="text-2xl md:text-5xl font-display italic text-brand-gold flex items-center justify-center gap-4 py-8">
            <Heart size={24} className="md:w-12 md:h-12" fill="currentColor" /> & <Heart size={24} className="md:w-12 md:h-12" fill="currentColor" />
          </span>
          <span className="block mt-2 md:mt-0">
            <span className="block md:inline">Pratiksha</span>{' '}
            <span className="block md:inline">Deshmukh</span>
          </span>
        </h1>

        <motion.p 
          className="text-xl md:text-2xl font-serif italic text-neutral-600 max-w-2xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          “Two hearts, one journey, a lifetime of love begins…”
        </motion.p>
      </motion.div>

      <div className="absolute inset-0 z-0">
        <img
          src="https://picsum.photos/seed/wedding-bg/1920/1080?blur=4"
          alt="Romantic Background"
          className="w-full h-full object-cover opacity-15"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-ivory/50 to-brand-ivory"></div>
      </div>

    </section>
  );
};

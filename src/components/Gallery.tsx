import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { X, Sparkles } from 'lucide-react';

const memories = [
  {
    src: "1.png",
    caption: "Our First Meet 💕",
    rotation: -6,
    x: "-18%",
    y: "20px",
    tapeColor: "rgba(212, 175, 55, 0.3)"
  },
  {
    src: "2.png",
    caption: "Forever Begins 💫",
    rotation: 4,
    x: "12%",
    y: "60px",
    tapeColor: "rgba(255, 182, 193, 0.4)"
  },
  {
    src: "3.png",
    caption: "Together Always ❤️",
    rotation: -2,
    x: "8%",
    y: "-30px",
    tapeColor: "rgba(173, 216, 230, 0.3)"
  },
  {
    src: "4.png",
    caption: "Timeless Love ✨",
    rotation: 3,
    x: "-5%",
    y: "10px",
    tapeColor: "rgba(255, 255, 153, 0.4)"
  }
];

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [loadedImages, setLoadedImages] = useState<Record<number, boolean>>({});
  const containerRef = useRef<HTMLDivElement>(null);

  const handleImageLoad = (index: number) => {
    setLoadedImages(prev => ({ ...prev, [index]: true }));
  };

  return (
    <section className="py-24 px-4 bg-brand-blush/20 relative overflow-hidden min-h-[600px]" ref={containerRef}>
      {/* Aesthetic Background Overlays */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-pink/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display italic text-neutral-800 mb-2">Our Moments</h2>
            <div className="w-24 h-px bg-brand-gold/30 mx-auto"></div>
          </motion.div>
          <p className="mt-4 text-neutral-500 font-handwriting text-2xl">A smooth journey through our favorite memories</p>
        </div>

        {/* Swipeable Carousel */}
        <div className="relative group">
          <motion.div 
            className="flex gap-8 overflow-x-auto pb-12 pt-6 px-4 scrollbar-hide snap-x snap-mandatory cursor-grab active:cursor-grabbing"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            {memories.map((memory, i) => (
              <motion.div
                key={i}
                className="flex-shrink-0 snap-center"
                whileHover={{ y: -10, transition: { duration: 0.3 } }}
              >
                <div 
                  className="relative group/card cursor-pointer"
                  onClick={() => {
                    setSelectedImage(i);
                  }}
                  style={{ transform: `rotate(${memory.rotation}deg)` }}
                >
                  {/* Washi Tape */}
                  <div 
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 backdrop-blur-[1px] z-20 opacity-80"
                    style={{ backgroundColor: memory.tapeColor, clipPath: 'polygon(5% 0%, 95% 0%, 100% 100%, 0% 100%)' }}
                  />

                  <div className="bg-white p-4 pb-16 shadow-xl rounded-sm ring-1 ring-black/5 flex flex-col items-center w-64 md:w-72">
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-neutral-100 rounded-[1px]">
                      {!loadedImages[i] && (
                        <div className="absolute inset-0 flex items-center justify-center bg-neutral-200 animate-pulse">
                           <div className="w-8 h-8 rounded-full border-2 border-brand-gold/30 border-t-brand-gold animate-spin"></div>
                        </div>
                      )}
                      <img 
                        src={memory.src} 
                        alt={memory.caption}
                        onLoad={() => handleImageLoad(i)}
                        className={`w-full h-full object-cover filter contrast-[1.05] brightness-[1.1] saturate-[0.8] sepia-[0.1] transition-opacity duration-700 ${loadedImages[i] ? 'opacity-100' : 'opacity-0'}`}
                      />
                      <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(0,0,0,0.1)] pointer-events-none"></div>
                      
                    </div>
                    <div className="mt-5 px-1">
                      <span className="font-handwriting text-3xl text-neutral-700 tracking-tight block text-center leading-none">{memory.caption}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Sparkle Decoration */}
          <div className="absolute -top-10 -left-6 pointer-events-none opacity-20">
             <Sparkles size={48} className="text-brand-gold animate-pulse" />
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 md:p-10 backdrop-blur-xl"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors z-[110] p-2">
              <X size={40} strokeWidth={1} />
            </button>
            
            <motion.div
              initial={{ scale: 0.85, y: 40 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, y: 40 }}
              className="relative max-w-4xl w-full bg-white p-4 md:p-8 shadow-[0_30px_100px_rgba(0,0,0,0.5)] rounded-sm border-[12px] border-white ring-1 ring-black/10 flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full flex justify-center">
                <img 
                  src={memories[selectedImage].src} 
                  alt={memories[selectedImage].caption}
                  className="w-full h-auto max-h-[65vh] object-contain rounded-sm"
                />
              </div>
              
              <div className="mt-8 md:mt-12 mb-4 md:mb-8 text-center px-8 w-full">
                <motion.h3 
                  key={selectedImage}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="font-handwriting text-5xl md:text-7xl text-neutral-800 tracking-tight leading-tight"
                >
                  {memories[selectedImage].caption}
                </motion.h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};



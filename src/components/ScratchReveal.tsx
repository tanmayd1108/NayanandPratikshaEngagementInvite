import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

export const ScratchReveal = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasTriggered, setHasTriggered] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width = 300;
    const height = canvas.height = 150;

    // Fill with gold texture
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, '#c5a059');
    gradient.addColorStop(0.5, '#e6d2a5');
    gradient.addColorStop(1, '#c5a059');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Add some sparkle patterns
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    for (let i = 0; i < 50; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * width, Math.random() * height, 1, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.font = 'bold 20px Inter';
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch to reveal', width / 2, height / 2 + 7);

    let isDrawing = false;
    let lastX = 0;
    let lastY = 0;

    const scrub = (e: MouseEvent | TouchEvent) => {
        if (!isDrawing || !canvas) return;
        
        const rect = canvas.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;

        const x = clientX - rect.left;
        const y = clientY - rect.top;

        ctx.globalCompositeOperation = 'destination-out';
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        ctx.lineWidth = 45;

        ctx.beginPath();
        ctx.moveTo(lastX, lastY);
        ctx.lineTo(x, y);
        ctx.stroke();

        lastX = x;
        lastY = y;

        if ('vibrate' in navigator) navigator.vibrate(5);
        
        requestAnimationFrame(() => debouncedCheckReveal());
    };

    let checkTimeout: any;
    const debouncedCheckReveal = () => {
        if (checkTimeout || hasTriggered) return;
        checkTimeout = setTimeout(() => {
            const imageData = ctx.getImageData(0, 0, width, height);
            const data = imageData.data;
            let transparentPixels = 0;
            for (let i = 0; i < data.length; i += 32) {
                if (data[i + 3] === 0) transparentPixels++;
            }
            const totalChecked = (width * height) / 8;
            const percent = (transparentPixels / totalChecked) * 100;
            
            if (percent > 45 && !hasTriggered) {
                setHasTriggered(true);
                confetti({
                    particleCount: 150,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#c5a059', '#fdf2f2', '#ffffff'],
                    gravity: 0.8,
                    scalar: 1.2
                });
            }
            checkTimeout = null;
        }, 150);
    };

    const start = (e: MouseEvent | TouchEvent) => { 
        isDrawing = true; 
        const rect = canvas.getBoundingClientRect();
        const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
        const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
        lastX = clientX - rect.left;
        lastY = clientY - rect.top;
    };
    const stop = () => { isDrawing = false; };

    const touchStart = (e: TouchEvent) => { if (e.cancelable) e.preventDefault(); start(e); };
    const touchMove = (e: TouchEvent) => { if (e.cancelable) e.preventDefault(); scrub(e); };
    const touchEnd = (e: TouchEvent) => { if (e.cancelable) e.preventDefault(); stop(); };

    canvas.addEventListener('mousedown', (e) => start(e));
    canvas.addEventListener('mousemove', scrub);
    canvas.addEventListener('mouseup', stop);
    canvas.addEventListener('mouseleave', stop);

    canvas.addEventListener('touchstart', touchStart, { passive: false });
    canvas.addEventListener('touchmove', touchMove, { passive: false });
    canvas.addEventListener('touchend', touchEnd, { passive: false });

    return () => {
        canvas.removeEventListener('mousedown', (e) => start(e));
        canvas.removeEventListener('mousemove', scrub);
        canvas.removeEventListener('mouseup', stop);
        canvas.removeEventListener('mouseleave', stop);
        canvas.removeEventListener('touchstart', touchStart);
        canvas.removeEventListener('touchmove', touchMove);
        canvas.removeEventListener('touchend', touchEnd);
    };
  }, [hasTriggered]);

  return (
    <section className="py-24 px-4 bg-white relative">
      <div className="max-w-md mx-auto text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           className="mb-8"
        >
          <h2 className="text-3xl font-serif mb-4 flex items-center justify-center gap-2">
            A Special Save The Date <Sparkles className="text-brand-gold" />
          </h2>
          <p className="text-neutral-500 mb-8 italic">Scratch to reveal our special date 💫</p>
        </motion.div>

        <div className="relative inline-block scratch-container">
          <div className="w-[300px] h-[150px] bg-brand-blush flex flex-col items-center justify-center rounded-xl shadow-inner border border-brand-gold/20">
             <span className="text-brand-gold text-4xl font-display font-bold">21 June 2026</span>
             <span className="text-neutral-400 text-sm mt-2 uppercase tracking-widest">Sunday</span>
          </div>
          <canvas 
            ref={canvasRef}
            className={`absolute inset-0 cursor-pointer rounded-xl transition-opacity duration-1000 ${hasTriggered ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          />
        </div>
      </div>
    </section>
  );
};

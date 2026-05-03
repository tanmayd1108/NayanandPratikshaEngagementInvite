import { motion } from 'motion/react';
import { Heart, Stars, CircleDot } from 'lucide-react';

const milestones = [
  {
    title: "First Meet",
    date: "A Magical Day",
    specificDate: "12 April 2026",
    icon: <Heart fill="currentColor" />,
    desc: "When our eyes first met and our souls recognized each other.",
  },
  {
    title: "Proposal",
    date: "The Yes Day",
    icon: <CircleDot fill="currentColor" />,
    desc: "A promise to stand by each other, through every sunrise and sunset.",
  },
  {
    title: "Engagement",
    date: "21 June 2026",
    icon: <Stars fill="currentColor" />,
    desc: "The beginning of our official journey as partners for life.",
  },
];

export const Timeline = () => {
  return (
    <section className="py-24 px-4 bg-brand-blush/30 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif text-neutral-800 mb-2">Our Love Story</h2>
          <p className="text-neutral-500 italic">Moments that led us here...</p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 w-px h-full timeline-line hidden md:block" />

          <div className="space-y-16">
            {milestones.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div className="flex-1 md:text-right w-full">
                  <div className={`p-8 glass-card rounded-3xl ${i % 2 === 0 ? 'md:mr-4' : 'md:ml-4'}`}>
                    <div className="mb-2">
                      <span className="text-brand-gold text-xs font-bold uppercase tracking-widest block">{item.date}</span>
                      {item.specificDate && (
                        <span className="text-neutral-400 text-[10px] uppercase tracking-[0.2em] mt-1 block">{item.specificDate}</span>
                      )}
                    </div>
                    <h4 className="text-2xl font-serif text-neutral-800 mb-2">{item.title}</h4>
                    <p className="text-neutral-600 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>

                <div className="relative z-10 w-12 h-12 bg-white rounded-full flex items-center justify-center text-brand-gold shadow-lg border border-brand-gold/20 shrink-0">
                  {item.icon}
                </div>

                <div className="flex-1 w-full md:block hidden"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

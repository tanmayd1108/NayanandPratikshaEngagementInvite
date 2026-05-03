import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';

export const Venue = () => {
  return (
    <section className="py-24 px-4 bg-white overflow-hidden" id="venue">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-gold/10 text-brand-gold text-xs font-bold uppercase tracking-widest mb-6">
            <MapPin size={14} /> The Venue
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-800 mb-6">Fiske Sabhagruh, Warud</h2>
          <p className="text-neutral-600 mb-8 leading-relaxed">
            Join us at the heart of Warud for a day filled with love, laughter, and celebration as we take the next step in our beautiful journey together.
          </p>
          
          <div className="space-y-4 mb-8 text-neutral-700">
             <div className="flex items-start gap-3">
               <MapPin className="text-brand-gold shrink-0 mt-1" size={20} />
               <span>Warud, Amravati, Maharashtra 444906</span>
             </div>
          </div>

          <a 
            href="https://www.google.com/maps/dir/?api=1&destination=Fiske+Sabhagruh+Warud" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-brand-gold text-white rounded-full hover:bg-neutral-800 transition-colors shadow-lg hover:shadow-xl translate-y-0 hover:-translate-y-1"
          >
            <Navigation size={20} /> Get Directions
          </a>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
           className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d118931.33234971844!2d78.2045542!3d21.4645227!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd596d132646b9d%3A0xe5f86ae61543666!2sFiske%20Sabhagruh%20Warud!5e0!3m2!1sen!2sin!4v1714630000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
};

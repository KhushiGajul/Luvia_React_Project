import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Jenkins",
    role: "Verified Buyer",
    text: "The hydration serum completely transformed my skin texture in just two weeks. It feels so luxurious!",
    rating: 5,
  },
  {
    id: 2,
    name: "Elena Rodriguez",
    role: "Beauty Editor",
    text: "Luvia brings a spa-like experience to my daily routine. The scent, the packaging, everything is perfect.",
    rating: 5,
  },
  {
    id: 3,
    name: "Michelle T.",
    role: "Verified Buyer",
    text: "Finally, a clean beauty brand that actually delivers results. I'm obsessed with the night cream.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white dark:bg-luxury-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
         <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-brand-rose/10 rounded-full blur-[100px]" />
         <div className="absolute -bottom-[20%] -left-[10%] w-[500px] h-[500px] bg-brand-terracotta/10 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-serif text-brand-berry dark:text-brand-rose mb-4">Loved by Thousands</h2>
          <div className="flex justify-center gap-1 text-brand-terracotta">
             {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-brand-nude/30 dark:bg-zinc-900 p-8 rounded-[32px] hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-1 mb-4 text-brand-rose">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-600 dark:text-gray-300 italic mb-6 leading-relaxed">"{t.text}"</p>
              <div>
                <h4 className="font-serif text-lg text-brand-berry dark:text-white">{t.name}</h4>
                <span className="text-xs uppercase tracking-widest text-gray-400">{t.role}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

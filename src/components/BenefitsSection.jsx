import { motion } from "framer-motion";
import { Leaf, Award, ShieldCheck, Heart } from "lucide-react";

const benefits = [
  {
    icon: Leaf,
    title: "100% Organic",
    desc: "Sourced from sustainable, pesticide-free farms.",
  },
  {
    icon: ShieldCheck,
    title: "Dermatologist Tested",
    desc: "Safe for sensitive skin and non-comedogenic.",
  },
  {
    icon: Award,
    title: "Premium Quality",
    desc: "Potent formulations with clinically proven results.",
  },
  {
    icon: Heart,
    title: "Cruelty Free",
    desc: "Never tested on animals, ethically made.",
  },
];

export default function BenefitsSection() {
  return (
    <section className="py-20 bg-brand-nude/50 dark:bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {benefits.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white dark:bg-zinc-800 text-brand-terracotta mb-6 shadow-sm rotate-3 hover:rotate-6 transition-transform">
                <b.icon size={32} />
              </div>
              <h3 className="font-serif text-xl text-brand-berry dark:text-brand-rose mb-3">
                {b.title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                {b.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

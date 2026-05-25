import React from 'react';
import { motion } from 'framer-motion';

const Trust = () => {
  return (
    <section id="trust" className="min-h-screen bg-black flex flex-col justify-center px-6 md:px-24 py-20 relative overflow-hidden">
      <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] font-bold text-emerald-400">THE CRED EXPERIENCE</p>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-7xl font-black tracking-tight leading-[1.05]"
          >
            members-only club for the trustworthy.
          </motion.h2>
          <p className="text-base md:text-lg text-neutral-400 max-w-md leading-relaxed">
            CRED champions high-trust individuals. Every member is verified, ensuring an exclusive community that deserves premium rewards and elite financial experiences.
          </p>
        </div>

        {/* Luxury Glassmorphic Card Visual */}
        <div className="w-full max-w-sm mx-auto h-64 bg-white/[0.03] border border-white/10 rounded-2xl p-8 backdrop-blur-md shadow-2xl flex flex-col justify-between relative group">
          <div className="flex justify-between items-start">
            <div className="text-sm font-bold tracking-[0.2em] uppercase text-white/30">cred card</div>
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-black text-xs">C</div>
          </div>
          <div className="space-y-2">
            <div className="text-xl font-mono tracking-widest text-neutral-300">XXXX XXXX XXXX 2026</div>
            <div className="text-xs uppercase tracking-widest text-emerald-400 font-bold">platinum member</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Trust;
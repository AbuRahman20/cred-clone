import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="min-h-screen relative flex flex-col items-center justify-center text-center px-4 pt-20 overflow-hidden bg-neutral-950">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[650px] h-[350px] md:h-[650px] bg-blue-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-5xl z-10 flex flex-col items-center">
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-8xl font-black tracking-tight leading-[0.95] mb-8 bg-gradient-to-b from-white via-white to-neutral-500 bg-clip-text text-transparent"
        >
          rewards for paying your credit card bills.
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base md:text-xl font-medium text-neutral-400 max-w-xl mb-14 tracking-wide"
        >
          join 15M+ members who win rewards and cashbacks everyday.
        </motion.p>

        {/* NeoPOP 3D Shadow Action Button */}
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="relative px-10 py-5 bg-white text-black font-extrabold text-sm md:text-base uppercase tracking-[0.2em] border-2 border-black shadow-[6px_6px_0px_0px_rgba(59,130,246,1)] transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-none"
        >
          Download CRED
        </motion.button>
      </div>
    </section>
  );
};

export default Hero;
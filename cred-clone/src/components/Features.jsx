import React from 'react';
import { motion } from 'framer-motion';

const cardData = [
  { title: "Credit Card Bill Payments", desc: "Pay all your cards in one absolute sleek dashboard instantly.", neon: "rgba(59,130,246,1)" },
  { title: "Assured Premium Rewards", desc: "Use CRED Coins to unlock mega luxury drops and burning cashbacks.", neon: "rgba(234,179,8,1)" },
  { title: "Credit Score Tracking", desc: "Monitor your credit profile metrics directly with real-time analysis.", neon: "rgba(244,63,94,1)" }
];

const Features = () => {
  return (
    <section id="features" className="min-h-screen bg-neutral-950 py-24 px-6 md:px-24 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="mb-16">
          <p className="text-xs uppercase tracking-[0.3em] font-bold text-neutral-500 mb-3">PRODUCT ARCHITECTURE</p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">explore dynamic tools.</h2>
        </div>

        {/* Responsive Grid Matrix Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cardData.map((card, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="bg-neutral-900 border-2 border-neutral-800 p-8 flex flex-col justify-between h-80 relative transition-all duration-300"
              style={{ boxShadow: `6px 6px 0px 0px ${card.neon}` }}
            >
              <div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight leading-none text-white">{card.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed font-medium">{card.desc}</p>
              </div>
              <div className="text-xs uppercase tracking-[0.2em] font-extrabold text-white cursor-pointer hover:underline">
                Explore Feature &rarr;
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
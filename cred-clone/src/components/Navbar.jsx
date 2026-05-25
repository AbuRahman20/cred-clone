import React from 'react';

const Navbar = () => {
  return (
    <nav className="w-full fixed top-0 left-0 bg-neutral-950/80 backdrop-blur-md z-50 border-b border-white/5 px-6 py-5 md:px-16 flex items-center justify-between">
      <div className="text-xl md:text-2xl font-black uppercase tracking-[0.25em] text-white cursor-pointer select-none">
        cred
      </div>
      <div className="hidden md:flex items-center gap-12 text-sm uppercase tracking-widest font-semibold text-neutral-400">
        <a href="#trust" className="hover:text-white transition-colors duration-300">Exclusivity</a>
        <a href="#features" className="hover:text-white transition-colors duration-300">Features</a>
        <a href="#security" className="hover:text-white transition-colors duration-300">Security</a>
      </div>
      <div>
        <button className="text-xs uppercase tracking-widest font-bold px-5 py-2.5 border border-white hover:bg-white hover:text-black transition-all duration-300">
          Sign In
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
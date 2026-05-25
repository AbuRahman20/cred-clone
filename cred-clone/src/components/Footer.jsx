import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full bg-neutral-950 border-t border-white/5 py-16 px-6 md:px-24 text-neutral-500 text-sm">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
        <div className="space-y-4">
          <div className="text-white font-bold tracking-widest uppercase">Products</div>
          <div className="flex flex-col gap-2 font-medium">
            <span className="hover:text-white cursor-pointer transition-colors">CRED Pay</span>
            <span className="hover:text-white cursor-pointer transition-colors">Credit Score</span>
            <span className="hover:text-white cursor-pointer transition-colors">Coins Rewards</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="text-white font-bold tracking-widest uppercase">Company</div>
          <div className="flex flex-col gap-2 font-medium">
            <span className="hover:text-white cursor-pointer transition-colors">About Us</span>
            <span className="hover:text-white cursor-pointer transition-colors">Careers</span>
            <span className="hover:text-white cursor-pointer transition-colors">Press Kit</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="text-white font-bold tracking-widest uppercase">Legal</div>
          <div className="flex flex-col gap-2 font-medium">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms & Conditions</span>
          </div>
        </div>
        <div className="space-y-4">
          <div className="text-white font-bold tracking-widest uppercase">Connect</div>
          <div className="flex flex-col gap-2 font-medium">
            <span className="hover:text-white cursor-pointer transition-colors">Instagram</span>
            <span className="hover:text-white cursor-pointer transition-colors">Twitter (X)</span>
            <span className="hover:text-white cursor-pointer transition-colors">LinkedIn</span>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between border-t border-white/5 pt-8 font-medium text-xs tracking-wider gap-4">
        <div>&copy; 2026 CRED CLONE DEVELOPMENT PROJECT. ALL RIGHTS RESERVED.</div>
        <div className="uppercase text-neutral-600">designed for premium experiences.</div>
      </div>
    </footer>
  );
};

export default Footer;
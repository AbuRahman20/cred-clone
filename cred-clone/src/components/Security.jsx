import React from 'react';

const Security = () => {
  return (
    <section id="security" className="min-h-screen bg-black flex flex-col justify-center px-6 md:px-24 py-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/5 blur-[140px] rounded-full pointer-events-none" />
      
      <div className="max-w-4xl mx-auto text-center z-10 space-y-6">
        <p className="text-xs uppercase tracking-[0.3em] font-bold text-red-500">zero compromise security</p>
        <h2 className="text-4xl md:text-7xl font-black tracking-tight leading-none">99.9% bank-grade encryption.</h2>
        <p className="text-base md:text-lg text-neutral-400 max-w-xl mx-auto font-medium leading-relaxed">
          CRED protects your financial transactions with extreme precision security layers. Your credentials and data patterns remain fully guarded round-the-clock.
        </p>
        <div className="inline-block mt-4 px-6 py-3 border border-red-500/30 bg-red-500/5 font-mono text-xs uppercase tracking-widest text-red-400">
          AES-256 Bit Encrypted Connection Secure
        </div>
      </div>
    </section>
  );
};

export default Security;
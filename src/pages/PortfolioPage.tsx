
import React, { useState, useEffect } from 'react';
import { PORTFOLIO_ITEMS, WHATSAPP_LINK } from '../constants';

const PortfolioPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
          <div className="max-w-3xl">
            <span className="text-primary font-black tracking-[0.3em] uppercase text-xs mb-6 block">Case Studies</span>
            <h1 className="font-display text-5xl lg:text-8xl font-black leading-[0.9] mb-10 tracking-tighter">
              Our Recent <br/><span className="text-primary">Work.</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl font-medium">
              Helping restaurants and local businesses thrive online with high-converting websites that capture the essence of their culinary identity.
            </p>
          </div>
        </div>
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 size-[800px] bg-primary/5 rounded-full blur-[150px] -z-0"></div>
      </section>

      {/* Grid Section */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {isLoading ? (
            [1, 2, 3, 4, 5, 6].map(i => <PortfolioItemSkeleton key={i} />)
          ) : (
            PORTFOLIO_ITEMS.map((item) => (
              <div key={item.id} className="group bg-white/5 rounded-[2rem] p-6 border border-white/10 hover:border-primary/50 transition-all duration-500 shadow-2xl animate-in fade-in slide-in-from-bottom-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black border border-white/5 mb-8">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110" 
                    style={{ backgroundImage: `url('${item.imageUrl}')` }}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/0 transition-colors duration-500"></div>
                </div>
                <div className="px-2">
                  <h3 className="font-display text-3xl font-bold mb-3 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-primary text-sm mb-4 font-bold uppercase tracking-widest">{item.subtitle}</p>
                  <p className="text-base leading-relaxed text-white/50 mb-8 font-medium">{item.description}</p>
                  <button className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-white/30 group-hover:text-white transition-colors">
                    View Case Study <span className="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_forward</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary/5 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-display text-5xl lg:text-6xl font-black mb-8 leading-none">Ready to start <br/>your project?</h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto font-medium">
            Let's build something amazing together for your restaurant business. We're ready when you are.
          </p>
          <a 
            href={WHATSAPP_LINK}
            className="inline-flex items-center gap-4 bg-[#25D366] text-white px-10 py-6 rounded-[2rem] text-xl font-black uppercase tracking-widest hover:scale-105 transition-all shadow-2xl shadow-[#25D366]/20"
          >
            <span className="material-symbols-outlined text-3xl">chat</span>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

const PortfolioItemSkeleton = () => (
  <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 animate-pulse">
    <div className="aspect-[4/3] bg-white/5 rounded-2xl mb-8"></div>
    <div className="h-8 bg-white/5 rounded w-3/4 mb-3"></div>
    <div className="h-4 bg-white/5 rounded w-1/4 mb-4"></div>
    <div className="h-16 bg-white/5 rounded w-full mb-8"></div>
    <div className="h-4 bg-white/5 rounded w-1/2"></div>
  </div>
);

export default PortfolioPage;

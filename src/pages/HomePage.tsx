
import React, { useState, useEffect } from 'react';
import { WHATSAPP_NUMBER, WHATSAPP_LINK, PORTFOLIO_ITEMS, PRICING_PLANS, TESTIMONIALS } from '../constants';
import { GoogleGenAI } from "@google/genai";
import { PortfolioItem } from '../types';

const HomePage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [localInsights, setLocalInsights] = useState<string | null>(null);
  const [nearbyPlaces, setNearbyPlaces] = useState<any[]>([]);
  const [findingPlaces, setFindingPlaces] = useState(false);
  const [pricingInView, setPricingInView] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    fetchFastInsights();
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target.id === 'pricing') {
              setPricingInView(true);
            }
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('.section-reveal');
    sections.forEach((section) => observer.observe(section));

    const pricingSection = document.getElementById('pricing');
    if (pricingSection) {
      observer.observe(pricingSection);
    }

    return () => observer.disconnect();
  }, []);

  const fetchFastInsights = async () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-1.5-flash',
        contents: "Give me 3 very short, bulleted marketing tips for modern Indian restaurants in 2024 to increase WhatsApp orders. Keep it under 50 words total.",
      });
      setLocalInsights(response.text || null);
    } catch (e) {
      console.error(e);
    }
  };

  const discoverLocalRestaurants = async () => {
    setFindingPlaces(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: "What are the top 3 best rated restaurants or cafes within 5km of my location? Focus on those that could benefit from a better website.",
        config: {
          tools: [{ googleMaps: {} }],
          toolConfig: {
            retrievalConfig: {
              latLng: {
                latitude: pos.coords.latitude,
                longitude: pos.coords.longitude
              }
            }
          }
        },
      });

      const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      setNearbyPlaces(sources.map(s => s.maps).filter(Boolean));
    } catch (e) {
      console.error("Maps Grounding Error:", e);
    } finally {
      setFindingPlaces(false);
    }
  };


  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSuccess(true);
      setTimeout(() => setFormSuccess(false), 5000);
    }, 1500);
  };

  return (
    <div className="bg-background-dark overflow-x-hidden">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest w-fit animate-pulse">
              <span className="material-symbols-outlined text-sm">verified</span> 3-5 Days Fast Delivery
            </div>
            <h1 className="font-display text-white text-5xl md:text-7xl font-black leading-[1.1] tracking-tight animate-fade-slide-up">
              Websites That Bring <span className="text-primary underline decoration-primary/20">Customers</span>, Not Just Visitors
            </h1>
            <p className="text-lg text-white/70 leading-relaxed max-w-lg animate-fade-slide-up delay-200">
              We help restaurants and local businesses get more orders through fast, professional websites and seamless WhatsApp integrations.
            </p>

            {localInsights && (
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4 max-w-lg animate-in fade-in duration-1000">
                <div className="flex items-center gap-2 text-primary text-xs font-black uppercase mb-2">
                  <span className="material-symbols-outlined text-sm">bolt</span> Fast AI Trends
                </div>
                <div className="text-xs text-white/60 whitespace-pre-line leading-relaxed">
                  {localInsights}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              <a href={`tel:${WHATSAPP_NUMBER}`} className="flex items-center gap-2 bg-primary text-background-dark h-14 px-8 rounded-xl font-bold text-lg hover:shadow-lg hover:brightness-110 transition-all animate-stagger-entry delay-300">
                <span className="material-symbols-outlined">call</span> {WHATSAPP_NUMBER}
              </a>
              <a href={WHATSAPP_LINK} className="flex items-center gap-3 bg-[#25D366] text-white h-14 px-8 rounded-xl font-bold text-lg shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:brightness-110 transition-all animate-stagger-entry delay-500">
                <span className="material-symbols-outlined">chat</span>
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="relative group">
            <div
              className="w-full aspect-[4/3] bg-cover bg-center rounded-[2rem] shadow-2xl relative z-10 border border-white/10 group-hover:scale-[1.01] transition-transform duration-500"
              style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDQBn6QoQNj5Na_zlNcjiJT1DTaqKdNpCfvUPy2-mtKANRoCntOjflKQ1FkVxfD_Oaoi-brFyfzQA9hUN-VbLQeXOmKhyOktsNCIkxt7aNFWzEco8Vgr-nImvmPjeGcwvjnp_UkajYWgY0rWLVa4jzY4-1YaX3jKzVue66vdvp2lyj_S4h6JoQUEf3gbGDhCoIh2_lhmr_gF_jLhfWAmqDF9NuIUY_YV7sUtr5Q4-I26Fin_j3JBaSSpVhHDUeBXz12CFO5aKe1xgc')` }}
            />
            <div className="absolute -bottom-6 -left-6 bg-card-dark p-6 rounded-2xl shadow-2xl z-20 border border-primary/20 animate-bounce-slow">
              <div className="flex items-center gap-4">
                <div className="size-12 bg-primary/20 rounded-lg flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">shopping_cart</span>
                </div>
                <div>
                  <p className="text-xs font-bold text-primary uppercase tracking-widest">New Order Received</p>
                  <p className="text-lg font-bold text-white">₹1,250.00 via WhatsApp</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery Tool */}
      <section className="py-24 bg-card-dark/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-gradient-to-br from-primary/10 to-transparent p-12 rounded-[3rem] border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-10">
              <span className="material-symbols-outlined text-[12rem]">travel_explore</span>
            </div>
            <div className="max-w-2xl relative z-10">
              <h2 className="font-display text-4xl font-bold mb-6">Discover Nearby Opportunities</h2>
              <p className="text-white/60 text-lg mb-8 leading-relaxed">We use Gemini AI and Google Maps data to analyze your local competition and find out how your restaurant can stand out.</p>
              <button
                onClick={discoverLocalRestaurants}
                disabled={findingPlaces}
                className="bg-primary text-background-dark px-10 py-5 rounded-2xl font-black uppercase tracking-widest flex items-center gap-4 hover:scale-105 transition-all disabled:opacity-50"
              >
                {findingPlaces ? <span className="material-symbols-outlined animate-spin">refresh</span> : <span className="material-symbols-outlined">explore</span>}
                Analyze My Location
              </button>

              {nearbyPlaces.length > 0 && (
                <div className="mt-12 grid sm:grid-cols-3 gap-4 animate-in fade-in slide-in-from-top-4">
                  {nearbyPlaces.map((place, i) => (
                    <a key={i} href={place.uri} target="_blank" rel="noopener noreferrer" className="bg-white/5 p-4 rounded-xl border border-white/10 hover:bg-white/10 transition-all group">
                      <p className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">{place.title}</p>
                      <p className="text-[10px] text-white/30 truncate">{place.uri}</p>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-card-dark" id="pricing">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="font-display text-4xl font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-white/60">No hidden costs. No commissions. Just fixed plans for your growth.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {isLoading
              ? [1, 2, 3].map(i => <PricingCardSkeleton key={i} />)
              : PRICING_PLANS.map((plan, idx) => <PricingCard key={idx} plan={plan} idx={idx} inView={pricingInView} />)
            }
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 section-reveal" id="services">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold mb-4">Tailored Solutions for Local Growth</h2>
          <p className="text-white/60 max-w-2xl mx-auto">Everything you need to take your restaurant or business online today.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ServiceCard icon="restaurant" title="Restaurant Website Design" description="High-converting, mobile-friendly designs tailored specifically for eateries and cloud kitchens." />
          <ServiceCard icon="map" title="Google Business Optimization" description="Be found on Google Maps and search results easily when people look for services near them." />
          <ServiceCard icon="chat" title="WhatsApp Ordering System" description="Streamline orders directly to your WhatsApp Business. No commission, more profit." />
          <ServiceCard icon="smart_toy" title="AI Agent Builder" description="Custom AI agents to handle bookings, customer queries, and reservations automatically." />
          <ServiceCard icon="auto_mode" title="WhatsApp Automation" description="Automated follow-ups, order tracking labels, and personalized marketing on WhatsApp." />
          <ServiceCard icon="support_agent" title="In-built AI Chat Support" description="Advanced AI chat integrated into your site to answer customer questions 24/7." />
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 max-w-7xl mx-auto px-6 section-reveal" id="portfolio">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-[0.3em] uppercase text-xs mb-4 block">Case Studies</span>
          <h2 className="font-display text-4xl font-bold mb-4 text-white">Our Recent <span className="text-primary">Work</span></h2>
          <p className="text-white/60 max-w-2xl mx-auto font-medium">Helping restaurants and local businesses thrive online with high-converting websites.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {PORTFOLIO_ITEMS.map((item) => (
            <div key={item.id} className="group bg-white/5 rounded-[2rem] p-6 border border-white/10 hover:border-primary/50 transition-all duration-500 shadow-2xl portfolio-card">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-black border border-white/5 mb-8">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 portfolio-image"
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
          ))}
        </div>
      </section>


      {/* Why Choose Us */}
      <section className="py-24 bg-card-dark" id="about">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-white/60 max-w-2xl mx-auto">We provide more than just a website; we provide a growth engine for your local business.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            <FeatureItem icon="bolt" title="Fast Delivery" text="Up and running in 3-5 days." />
            <FeatureItem icon="smartphone" title="Mobile First" text="Designed for 90% of users." />
            <FeatureItem icon="trending_up" title="Growth Focus" text="Optimized for conversions." />
            <FeatureItem icon="chat" title="WhatsApp Support" text="Direct line to our experts." />
            <FeatureItem icon="storefront" title="Local Experts" text="We know your market." />
          </div>
        </div>
      </section>

      {/* Testimonial Slider Section */}
      <TestimonialSlider />

      {/* Lead Form */}
      <section className="py-24 bg-background-dark">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold mb-8 leading-tight">Built for Business Growth</h2>
              <div className="space-y-8">
                <ValuePoint icon="speed" title="Insanely Fast Delivery" text="Get your professional website live in just 3-5 working days." />
                <ValuePoint icon="devices" title="Mobile Optimized" text="90% of your customers order from phones. We design for them first." />
              </div>
            </div>
            <div className="bg-card-dark rounded-3xl p-10 border border-white/5 shadow-2xl relative overflow-hidden">
              <h3 className="font-display text-2xl font-bold mb-6 text-primary">Request a Free Demo</h3>
              {formSuccess ? (
                <div className="text-center py-12">
                  <span className="material-symbols-outlined text-5xl text-green-500 mb-4">check_circle</span>
                  <p className="font-bold">Sent! Check WhatsApp shortly.</p>
                </div>
              ) : (
                <form className="space-y-4" onSubmit={handleFormSubmit}>
                  <FormInput label="Business Name" placeholder="e.g. Urban Sips Cafe" required />
                  <FormInput label="WhatsApp Number" type="tel" placeholder="+91" required />
                  <button
                    disabled={isSubmitting}
                    className="w-full bg-primary text-background-dark font-black h-16 rounded-xl mt-6 hover:brightness-110 active:scale-95 transition-all text-lg flex items-center justify-center gap-3"
                  >
                    {isSubmitting ? 'Generating...' : 'Get Demo Link'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Testimonial Slider Component
const TestimonialSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 bg-background-dark border-y border-white/5">
      <div className="max-w-5xl mx-auto px-6 relative">
        <div className="text-center mb-12">
          <h2 className="font-display text-4xl font-bold">What Our Partners Say</h2>
        </div>

        <div className="relative min-h-[350px] md:min-h-[250px] flex items-center">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={t.id}
              className={`absolute inset-0 flex flex-col items-center text-center transition-all duration-700 ease-in-out ${idx === current ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
                }`}
            >
              <div className="text-primary/20 mb-6">
                <span className="material-symbols-outlined text-7xl select-none">format_quote</span>
              </div>
              <p className="text-2xl md:text-3xl font-display leading-relaxed text-white/90 mb-8 italic">
                "{t.content}"
              </p>
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={`material-symbols-outlined text-sm ${i < t.rating ? 'text-primary fill-1' : 'text-white/10'}`}>
                    star
                  </span>
                ))}
              </div>
              <div>
                <p className="font-bold text-white text-lg">{t.author}</p>
                <p className="text-primary text-sm font-bold uppercase tracking-widest">
                  {t.role}, {t.business}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-center items-center gap-8 mt-12">
          <button
            onClick={prev}
            className="size-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors group"
          >
            <span className="material-symbols-outlined group-hover:-translate-x-1 transition-transform">west</span>
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`size-2 rounded-full transition-all ${idx === current ? 'bg-primary w-6' : 'bg-white/20'}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="size-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors group"
          >
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">east</span>
          </button>
        </div>
      </div>
    </section>
  );
};

// Other Helper components
const TrustItem = ({ icon, text }: { icon: string; text: string }) => (
  <div className="flex items-center gap-3 font-bold uppercase tracking-widest text-sm text-white">
    <span className="material-symbols-outlined text-primary">{icon}</span> {text}
  </div>
);
const ServiceCard = ({ icon, title, description }: { icon: string; title: string; description: string }) => (
  <div className="bg-card-dark p-10 rounded-2xl border border-white/5 hover:border-primary/50 hover:bg-white/5 transition-all group service-card">
    <div className="size-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-background-dark transition-all duration-300 service-icon">
      <span className="material-symbols-outlined text-4xl">{icon}</span>
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-white/60 leading-relaxed">{description}</p>
  </div>
);
const FeatureItem = ({ icon, title, text }: { icon: string; title: string; text: string }) => (
  <div className="text-center group">
    <div className="size-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
      <span className="material-symbols-outlined text-3xl">{icon}</span>
    </div>
    <h4 className="font-bold mb-2">{title}</h4>
    <p className="text-sm text-white/50 leading-relaxed">{text}</p>
  </div>
);
const ValuePoint = ({ icon, title, text }: { icon: string; title: string; text: string }) => (
  <div className="flex items-start gap-5 group">
    <div className="size-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
      <span className="material-symbols-outlined text-2xl">{icon}</span>
    </div>
    <div>
      <h4 className="font-bold text-xl mb-1">{title}</h4>
      <p className="text-white/60">{text}</p>
    </div>
  </div>
);
const FormInput = ({ label, type = "text", placeholder, required = false }: any) => (
  <div>
    <label className="block text-sm font-bold text-white/70 mb-2 uppercase tracking-widest">{label}</label>
    <input type={type} required={required} className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 focus:ring-2 focus:ring-primary outline-none form-input-focus" placeholder={placeholder} />
  </div>
);
const PricingCard = ({ plan, idx, inView }: any) => {
  // Staggered animation classes: middle card (idx 1) enters first
  const getAnimationClass = () => {
    if (!inView) return '';
    if (idx === 1) return 'card-enter'; // Middle card (popular) - no delay
    if (idx === 0) return 'card-enter-delay-1'; // Left card - slight delay
    return 'card-enter-delay-2'; // Right card - more delay
  };

  return (
    <div className={`p-10 rounded-[2.5rem] border flex flex-col relative transition-all ${plan.isPopular
      ? 'bg-white/10 border-primary border-2 z-10 premium-card-glow premium-idle-pulse page-load-focus hover:scale-[1.07] hover:shadow-[0_0_40px_rgba(245,162,61,0.5)] shadow-[0_8px_30px_rgba(245,162,61,0.25)]'
      : 'bg-white/5 border-white/10 hover:scale-[1.02] shadow-lg'
      } ${getAnimationClass()}`}>
      {plan.isPopular && <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-primary text-background-dark px-6 py-1.5 rounded-full text-xs font-black tracking-widest uppercase">Popular</div>}
      <h3 className="text-lg font-bold mb-2 uppercase tracking-widest text-white/70">{plan.name}</h3>
      <p className="text-5xl font-black mb-10 text-white">{plan.price}</p>
      <ul className="space-y-5 mb-10 flex-1">
        {plan.features.map((f: string, i: number) => (
          <li
            key={i}
            className={`flex items-center gap-4 text-sm font-medium text-white/80 ${inView ? 'feature-item' : 'opacity-0'}`}
            style={{ animationDelay: `${0.4 + i * 0.1}s` }}
          >
            <span className="material-symbols-outlined text-primary text-xl">check_circle</span> {f}
          </li>
        ))}
      </ul>
      <button className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest transition-all ${plan.isPopular ? 'bg-primary text-background-dark' : 'border-2 border-primary text-primary hover:bg-primary hover:text-background-dark'}`}>
        Choose {plan.name}
      </button>
    </div>
  );
};
const PricingCardSkeleton = () => <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 h-[500px] animate-pulse"></div>;

export default HomePage;

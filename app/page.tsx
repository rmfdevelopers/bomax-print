'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Package, 
  PenTool, 
  Printer, 
  Gift, 
  Phone, 
  Instagram, 
  Mail, 
  MapPin, 
  Layers, 
  Sliders, 
  Zap, 
  CheckCheck, 
  Loader2, 
  ArrowRight, 
  ImageOff,
  Menu,
  X
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: layered
// Divider Style: D-RULE
// Typography Personality: refined

// --- Hooks ---

const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

// --- Components ---

function SafeImage({ src, alt, fill, width, height, className, priority }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-[#222] ${className}`}>
        <ImageOff size={24} className="text-white/10" />
      </div>
    );
  }
  return (
    <Image 
      src={src} alt={alt} fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority}
      onError={() => setError(true)} 
    />
  );
}

const Navbar = ({ brand, links }: { brand: any, links: any[] }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-primary/95 backdrop-blur-xl py-4 shadow-2xl' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-black text-white text-xl">B</div>
          <span className="font-heading font-black text-xl tracking-tighter uppercase">{brand.name}</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          {links.map((link: any) => (
            <a key={link.name} href={link.href} className="text-xs font-bold uppercase tracking-widest text-white/70 hover:text-accent transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-white text-black px-6 py-2.5 rounded-full font-black text-xs uppercase tracking-tighter hover:bg-accent hover:text-white transition-all">
            Get Quote
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenu(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-[60] bg-primary transition-transform duration-500 ${mobileMenu ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 flex justify-between items-center border-b border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-black text-white">B</div>
            <span className="font-heading font-black text-lg uppercase tracking-tighter">{brand.name}</span>
          </div>
          <button onClick={() => setMobileMenu(false)}><X size={32} /></button>
        </div>
        <div className="flex flex-col p-10 gap-8">
          {links.map((link: any) => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenu(false)} className="text-4xl font-black uppercase tracking-tighter text-white hover:text-accent">
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setMobileMenu(false)} className="mt-4 bg-accent text-white p-6 rounded-2xl font-black text-xl text-center uppercase">
            Start Your Project
          </a>
        </div>
      </div>
    </nav>
  );
};

const ContactForm = ({ accent }: { accent: string }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="pebble-card p-12 text-center flex flex-col items-center justify-center min-h-[400px]">
        <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center mb-6 text-accent">
          <CheckCheck size={40} />
        </div>
        <h3 className="text-primary font-heading text-3xl font-black mb-2">Order Received</h3>
        <p className="text-primary/60 max-w-xs">Our desk team will review your specs and send a formal quote shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="pebble-card p-8 md:p-12 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input 
          type="text" placeholder="Full Name" required 
          className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 text-primary outline-none focus:ring-2 focus:ring-accent/20 transition-all"
          onChange={e => setForm({...form, name: e.target.value})}
        />
        <input 
          type="email" placeholder="Email Address" required 
          className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 text-primary outline-none focus:ring-2 focus:ring-accent/20 transition-all"
          onChange={e => setForm({...form, email: e.target.value})}
        />
      </div>
      <input 
        type="tel" placeholder="Phone Number (WhatsApp preferred)" required 
        className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 text-primary outline-none focus:ring-2 focus:ring-accent/20 transition-all"
        onChange={e => setForm({...form, phone: e.target.value})}
      />
      <textarea 
        rows={4} placeholder="Project Details (Quantity, Size, Material...)" required 
        className="w-full bg-white border border-black/5 rounded-2xl px-6 py-4 text-primary outline-none focus:ring-2 focus:ring-accent/20 transition-all"
        onChange={e => setForm({...form, message: e.target.value})}
      />
      <button 
        type="submit" disabled={loading}
        className="w-full bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-accent transition-all flex items-center justify-center gap-3 disabled:opacity-50"
      >
        {loading ? <Loader2 className="animate-spin" /> : <>Send Inquiry <ArrowRight size={20} /></>}
      </button>
    </form>
  );
};

// --- Page Layout ---

export default function Home() {
  const brand = {
    name: "Bomax Print",
    tagline: "Packaging Your Success",
    description: "Lagos' premier destination for high-end custom packaging and precision digital printing solutions, designed to elevate brand identity through tactile excellence.",
    industry: "services",
    region: "nigeria",
    currency: "₦"
  };

  const products = [
    { name: "Custom Rigid Gift Box", description: "Hand-crafted luxury boxes with magnetic closures and matte lamination.", price: "₦15,500", img: "https://picsum.photos/seed/bomax1/800/1000" },
    { name: "Premium Branded Shopping Bags", description: "Heavyweight art paper bags with reinforced rope handles and foil stamping.", price: "₦850", img: "https://picsum.photos/seed/bomax2/800/1000" },
    { name: "Corporate Brand Manuals", description: "Full-color digital printing on premium 300gsm silk card stock.", price: "₦2,500", img: "https://picsum.photos/seed/bomax3/800/1000" },
    { name: "Bespoke Event Souvenirs", description: "Curated custom-printed items for high-profile corporate gatherings.", price: "₦12,000", img: "https://picsum.photos/seed/bomax4/800/1000" }
  ];

  const features = [
    { title: "Custom Packaging", description: "Tailored structural designs that protect and present your products beautifully.", icon: Package },
    { title: "Graphic Design", description: "Creative visual identities developed by our expert in-house design studio.", icon: PenTool },
    { title: "Digital Print", description: "High-fidelity, short-run digital printing with rapid turnaround times.", icon: Printer },
    { title: "Premium Souvenirs", description: "Memorable brand touchpoints crafted from the finest materials.", icon: Gift }
  ];

  const revealHero = useScrollReveal();
  const revealFeatures = useScrollReveal();
  const revealProducts = useScrollReveal();
  const revealAbout = useScrollReveal();
  const revealContact = useScrollReveal();

  return (
    <main className="relative">
      <Navbar brand={brand} links={[
        {name: "Home", href: "#hero"},
        {name: "Specialties", href: "#features"},
        {name: "Solutions", href: "#products"},
        {name: "Bulk", href: "#about"},
        {name: "Order", href: "#contact"}
      ]} />

      {/* HERO (HR-C) - Asymmetric Split */}
      <section id="hero" ref={revealHero.ref} className="min-h-screen grid lg:grid-cols-2 items-center bg-primary overflow-hidden">
        <div className={`px-6 md:px-16 pt-32 pb-16 transition-all duration-1000 ${revealHero.isVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-8'}`}>
          <p className="text-accent font-black uppercase tracking-[0.4em] mb-6 text-sm">Est. Lagos</p>
          <h1 className="font-heading text-6xl md:text-8xl font-black leading-[0.9] tracking-tighter mb-8">
            Packaging <br/> <span className="text-white/20">Your</span> Success
          </h1>
          <p className="text-white/50 text-lg md:text-xl max-w-lg mb-10 leading-relaxed font-light">
            Elevate your brand with Lagos' most sophisticated custom packaging and print solutions. Precision crafted, locally delivered.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <a href="#contact" className="bg-accent text-white px-10 py-5 rounded-full font-black uppercase tracking-widest text-sm hover:scale-105 transition-transform text-center">
              Start Your Project
            </a>
            <a href="#products" className="border border-white/20 text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm hover:bg-white/5 transition-all text-center">
              View Catalogue
            </a>
          </div>
          <div className="mt-16 flex gap-12 border-t border-white/5 pt-10">
            <div>
              <p className="text-3xl font-black">24hr</p>
              <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Quote Turnaround</p>
            </div>
            <div>
              <p className="text-3xl font-black">100%</p>
              <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Customizable</p>
            </div>
          </div>
        </div>
        <div className={`relative h-[60vh] lg:h-full transition-all duration-1000 delay-300 ${revealHero.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
          <SafeImage 
            src="https://images.unsplash.com/photo-1626021407844-508496a3cd10?auto=format&fit=crop&q=80" 
            alt="Bomax Luxury Packaging" 
            fill 
            className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/20 to-transparent" />
        </div>
      </section>

      {/* FEATURES (F-ICON-GRID) - Soft Pebble Style */}
      <section id="features" ref={revealFeatures.ref} className="py-24 md:py-32 bg-pebble px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-primary font-heading text-4xl md:text-6xl font-black mb-4 tracking-tighter uppercase">Our Specialties</h2>
            <div className="w-20 h-1.5 bg-accent mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} 
                style={{ transitionDelay: `${i * 120}ms` }}
                className={`pebble-card p-10 hover:-translate-y-2 transition-all duration-700 ${revealFeatures.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-accent mb-6 shadow-sm">
                  <f.icon size={28} />
                </div>
                <h3 className="text-primary font-heading text-xl font-black mb-3">{f.title}</h3>
                <p className="text-primary/60 text-sm leading-relaxed">{f.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIVIDER RULE */}
      <div className="bg-pebble">
        <div className="max-w-6xl mx-auto py-12 flex items-center gap-8 px-6">
          <div className="flex-1 h-px bg-black/5" />
          <span className="text-black/20 font-black text-[10px] uppercase tracking-[0.5em] whitespace-nowrap">Premium Craftsmanship</span>
          <div className="flex-1 h-px bg-black/5" />
        </div>
      </div>

      {/* PRODUCTS (P-EDITORIAL / E-commerce Grid) */}
      <section id="products" ref={revealProducts.ref} className="py-24 md:py-32 bg-primary px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="font-heading text-5xl md:text-7xl font-black leading-none mb-4">Featured <br/>Solutions</h2>
              <p className="text-white/40 uppercase tracking-widest text-xs font-bold">Sharp delivery, nationwide.</p>
            </div>
            <a href="#contact" className="group flex items-center gap-3 text-accent font-black uppercase text-sm tracking-widest border-b border-accent/20 pb-2 hover:border-accent transition-all">
              Request Custom Quote <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {products.map((p, i) => (
              <div key={i} className={`group transition-all duration-700 ${revealProducts.isVisible ? 'scale-100 opacity-100' : 'scale-90 opacity-0'}`} style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="relative aspect-[4/5] rounded-3xl overflow-hidden mb-6 bg-[#222]">
                  <SafeImage src={p.img} alt={p.name} fill className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" />
                  <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    {p.price}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-60" />
                </div>
                <h3 className="font-heading text-xl font-black mb-2">{p.name}</h3>
                <p className="text-white/40 text-xs mb-4 line-clamp-2">{p.description}</p>
                <a href="#contact" className="block w-full border border-white/10 rounded-2xl py-4 text-center text-xs font-black uppercase tracking-widest hover:bg-white hover:text-primary transition-all">
                  Get Price Guide
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / BULK (Horizontal Split with Stats) */}
      <section id="about" ref={revealAbout.ref} className="py-24 md:py-32 bg-accent/5 px-6 border-y border-white/5">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className={`transition-all duration-1000 ${revealAbout.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
            <h2 className="font-heading text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-none">The Bulk <br/> Advantage</h2>
            <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-10 font-light">
              We specialize in scaling your brand footprint. Our Lagos production facility is optimized for volume, offering significant cost-savings on all bulk requirements. Experience the perfect blend of artisanal quality and industrial scale.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {[
                { n: "30+", l: "Min. Bulk Order", i: Layers },
                { n: "24hr", l: "Fast Quoting", i: Zap }
              ].map((s, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-xl flex items-center justify-center text-accent shrink-0">
                    <s.i size={24} />
                  </div>
                  <div>
                    <p className="text-2xl font-black">{s.n}</p>
                    <p className="text-white/40 text-[10px] uppercase tracking-widest mt-1 font-bold">{s.l}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={`grid grid-cols-2 gap-4 transition-all duration-1000 delay-300 ${revealAbout.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <div className="space-y-4 pt-12">
              <div className="relative h-64 rounded-3xl overflow-hidden">
                <SafeImage src="https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&q=80" alt="Print detail" fill className="object-cover grayscale" />
              </div>
              <div className="relative h-48 rounded-3xl overflow-hidden">
                <SafeImage src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80" alt="Workshop" fill className="object-cover grayscale" />
              </div>
            </div>
            <div className="space-y-4">
              <div className="relative h-48 rounded-3xl overflow-hidden">
                <SafeImage src="https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&q=80" alt="Branding" fill className="object-cover grayscale" />
              </div>
              <div className="relative h-64 rounded-3xl overflow-hidden">
                <SafeImage src="https://images.unsplash.com/photo-1621600411688-4be93cd68504?auto=format&fit=crop&q=80" alt="Packaging" fill className="object-cover grayscale" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT (C1) - The Order Desk */}
      <section id="contact" ref={revealContact.ref} className="py-24 md:py-32 bg-primary px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.5fr] gap-16 md:gap-24">
          <div className={`transition-all duration-1000 ${revealContact.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <h2 className="font-heading text-5xl md:text-7xl font-black mb-8 leading-none tracking-tighter">The Order <br/>Desk</h2>
            <p className="text-white/40 text-lg mb-12 max-w-sm">
              Ready to elevate your tactile brand identity? Fill out the brief below and our packaging experts will get back to you with a formal quote.
            </p>
            <div className="space-y-8">
              <a href="https://wa.me/2348147235952" className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:bg-accent group-hover:text-white group-hover:border-accent transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1 font-bold">WhatsApp</p>
                  <p className="text-xl font-bold">+234 814 723 5952</p>
                </div>
              </a>
              <div className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1 font-bold">Lagos Facility</p>
                  <p className="text-xl font-bold">Lagos, Nigeria</p>
                </div>
              </div>
              <a href="https://instagram.com/@bomax_print" className="flex items-center gap-5 group">
                <div className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center text-white/50 group-hover:bg-[#E4405F] group-hover:text-white group-hover:border-[#E4405F] transition-all">
                  <Instagram size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1 font-bold">Portfolio</p>
                  <p className="text-xl font-bold">@bomax_print</p>
                </div>
              </a>
            </div>
          </div>
          <div className={`transition-all duration-1000 delay-300 ${revealContact.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            <ContactForm accent="#C2185B" />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0f0f0f] pt-24 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center font-black text-white text-2xl">B</div>
                <span className="font-heading font-black text-3xl uppercase tracking-tighter">{brand.name}</span>
              </div>
              <p className="text-white/30 text-lg max-w-sm mb-8 leading-relaxed">
                Precision digital printing and premium custom packaging solutions based in Lagos, Nigeria. Elevating brands since inception.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:bg-accent hover:text-white hover:border-accent transition-all">
                  <Instagram size={18} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-heading font-black uppercase text-xs tracking-[0.2em] mb-8 text-white">Quick Links</h4>
              <ul className="space-y-4">
                {["Home", "Categories", "Shop", "Bulk Orders", "Order Desk"].map(link => (
                  <li key={link}><a href={`#${link.toLowerCase().replace(' ', '')}`} className="text-white/40 hover:text-accent text-sm font-medium transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-heading font-black uppercase text-xs tracking-[0.2em] mb-8 text-white">Contact Info</h4>
              <ul className="space-y-4 text-white/40 text-sm">
                <li className="flex items-start gap-3"><MapPin size={16} className="shrink-0 mt-0.5 text-accent" /> Lagos, Nigeria</li>
                <li className="flex items-start gap-3"><Phone size={16} className="shrink-0 mt-0.5 text-accent" /> +234 814 723 5952</li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-white/20 text-xs font-bold uppercase tracking-widest">
              &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
            </p>
            <p className="text-white/10 text-[10px] font-bold uppercase tracking-widest">
              Design by The Architect
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
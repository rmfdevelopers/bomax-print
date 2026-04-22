'use client';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: textured
// Divider Style: D-GRID
// Typography Personality: oversized

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Package, 
  Printer, 
  Palette, 
  Gift, 
  ShieldCheck, 
  CheckCircle, 
  Zap, 
  Menu, 
  X, 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  ArrowRight, 
  Loader2, 
  CheckCheck, 
  ImageOff 
} from 'lucide-react';

const BRAND = {
  name: "Bomax Print",
  tagline: "Precision in Every Print",
  description: "Lagos' premier destination for smart printing, high-end packaging, and digital branding solutions where technology meets craft.",
  industry: "Printing & Branding",
  region: "Nigeria",
  currency: "₦",
  bn: "BN 7841896"
};

const IMAGES = {
  hero: "https://picsum.photos/seed/bomax-hero/1920/1080",
  products: [
    "https://picsum.photos/seed/services2/800/600",
    "https://picsum.photos/seed/services3/800/600",
    "https://picsum.photos/seed/services4/800/600",
    "https://picsum.photos/seed/services5/800/600",
    "https://picsum.photos/seed/services6/800/600",
    "https://picsum.photos/seed/services7/800/600"
  ]
};

// --- Custom Hooks ---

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

const useTypewriter = (text: string, speed = 55) => {
  const [display, setDisplay] = useState('');
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) { setDisplay(prev => prev + text.charAt(i)); i++; }
      else clearInterval(timer);
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);
  return display;
};

// --- Components ---

function SafeImage({ src, alt, fill, width, height, className, priority }: {
  src: string; alt: string; fill?: boolean; width?: number; height?: number;
  className?: string; priority?: boolean;
}) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-gradient-to-br from-secondary to-primary/20 ${className}`}>
        <ImageOff size={28} className="text-white/20" />
      </div>
    );
  }
  return (
    <Image src={src} alt={alt} fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} priority={priority}
      onError={() => setError(true)} />
  );
}

const Divider = () => (
  <div className="py-10 border-y border-white/10 bg-black/20">
    <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 px-4">
      {['Precision', 'Craft', 'Impact', 'Trust', 'Technology'].map((word, i) => (
        <div key={i} className="flex items-center gap-3 text-white/30 text-[10px] font-mono tracking-[0.3em] uppercase">
          <div className="w-1 h-1 rounded-full bg-primary" />
          {word}
        </div>
      ))}
    </div>
  </div>
);

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-secondary/95 backdrop-blur-xl border-b border-white/5 py-4' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="bg-primary px-2 py-1 text-black font-black text-2xl tracking-tighter transition-transform group-hover:-rotate-2">BOMAX</div>
          </a>
          
          <div className="hidden md:flex items-center gap-10">
            {['Services', 'Showcase', 'About', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-bold uppercase tracking-widest text-white/70 hover:text-primary transition-colors">
                {link}
              </a>
            ))}
            <a href="#contact" className="bg-primary text-black px-6 py-2.5 rounded-none font-black text-xs uppercase tracking-tighter hover:brightness-110 transition-all">
              Consult an Expert
            </a>
          </div>

          <button onClick={() => setIsOpen(true)} className="md:hidden text-white">
            <Menu size={32} />
          </button>
        </div>
      </nav>

      <div className={`fixed inset-0 z-[60] bg-secondary transition-transform duration-500 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-between items-center mb-16">
            <div className="bg-primary px-2 py-1 text-black font-black text-2xl">BOMAX</div>
            <button onClick={() => setIsOpen(false)} className="text-white"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-8">
            {['Services', 'Showcase', 'About', 'Contact'].map(link => (
              <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setIsOpen(false)} className="text-4xl font-black uppercase tracking-tighter text-white hover:text-primary transition-colors">
                {link}
              </a>
            ))}
          </div>
          <div className="mt-auto border-t border-white/10 pt-8">
            <p className="text-white/40 text-sm uppercase tracking-widest mb-4">Lagos, Nigeria</p>
            <a href="mailto:contact@bomaxprint.com" className="text-xl font-bold text-primary">Precision in Every Print</a>
          </div>
        </div>
      </div>
    </>
  );
};

// --- Page Sections ---

const Hero = () => {
  const typedText = useTypewriter("The New Era of Smart Printing.");
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center bg-black px-6 overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-white opacity-20 pointer-events-none" />
      <div className="absolute top-1/4 -right-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto w-full pt-20">
        <h1 className="font-heading text-[12vw] md:text-[9vw] font-black text-white leading-[0.85] tracking-tighter">
          {typedText}<span className="text-primary animate-pulse">_</span>
        </h1>
        <div className="mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-10 border-t border-white/10 pt-10">
          <div className="max-w-xl">
            <p className="text-white/50 text-xl md:text-2xl leading-tight">
              Lagos-based precision engineering meets high-end digital branding. We redefine excellence across every substrate.
            </p>
            <div className="mt-6 flex gap-6 text-[10px] font-mono tracking-[0.2em] text-primary/60 uppercase">
              <span>Smart Packaging</span>
              <span>•</span>
              <span>Brand Systems</span>
              <span>•</span>
              <span>Souvenirs</span>
            </div>
          </div>
          <a href="#contact" className="bg-primary text-black px-12 py-5 font-black text-lg
            shadow-[8px_8px_0px_rgba(255,255,255,0.1)]
            hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_rgba(255,255,255,0.1)]
            transition-all duration-200 shrink-0 uppercase tracking-tighter">
            Consult an Expert
          </a>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const { ref, isVisible } = useScrollReveal();
  const features = [
    { title: "Smart Packaging", desc: "Custom engineering for structural integrity and shelf-appeal.", icon: Package },
    { title: "Digital Precision", desc: "High-fidelity color matching and sharp detail on every substrate.", icon: Printer },
    { title: "Creative Design", desc: "Expert visual strategy to bring your brand identity to life.", icon: Palette },
    { title: "Branded Souvenirs", desc: "Customized high-impact merchandise for events and gifts.", icon: Gift }
  ];

  return (
    <section id="services" ref={ref} className="py-28 px-6 bg-secondary/50 border-y border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className={`mb-20 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-heading text-6xl font-black text-white leading-none">Our Printing Ecosystem</h2>
          <p className="text-primary mt-4 font-mono uppercase tracking-[0.3em] text-xs">Modern solutions for ambitious brands</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} 
              style={{ transitionDelay: `${i * 120}ms` }}
              className={`p-8 bg-white/5 border border-white/5 hover:border-primary/40 group transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
              <div className="w-14 h-14 bg-primary/10 flex items-center justify-center mb-10 group-hover:bg-primary transition-colors duration-500">
                <f.icon className="text-primary group-hover:text-black transition-colors" size={28} />
              </div>
              <h3 className="font-heading text-2xl font-black text-white mb-4 group-hover:text-primary transition-colors">{f.title}</h3>
              <p className="text-white/40 leading-relaxed text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const { ref, isVisible } = useScrollReveal();
  return (
    <section id="showcase" ref={ref} className="py-28 px-6 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <h2 className={`font-heading text-6xl font-black text-white transition-all duration-700 ${isVisible ? 'opacity-100 skew-y-0' : 'opacity-0 skew-y-3'}`}>Product Showcase</h2>
          <p className="text-white/40 max-w-xs font-medium italic">A high-contrast look at our latest precision work, from Lagos to the world.</p>
        </div>
        
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {IMAGES.products.map((src, i) => (
            <div key={i} 
              className={`break-inside-avoid relative overflow-hidden group transition-all duration-1000 ${isVisible ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'}`}
              style={{ transitionDelay: `${i * 150}ms` }}>
              <SafeImage src={src} alt="Showcase Item" className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105" />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  const { ref, isVisible } = useScrollReveal();
  const stats = [
    { number: BRAND.bn, label: "Registered Business", icon: ShieldCheck },
    { number: "500+", label: "Projects Delivered", icon: CheckCircle },
    { number: "24hr", label: "Rapid Response", icon: Zap }
  ];

  return (
    <section id="about" ref={ref} className="py-28 px-6 bg-primary/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
          <h2 className="font-heading text-6xl font-black text-white mb-8">Built on Trust</h2>
          <p className="text-white/60 text-xl leading-relaxed mb-10">
            Bomax Print combines technical expertise with a commitment to quality that is verified and reliable. We are dedicated to providing the Nigerian market with international printing standards.
          </p>
          <div className="inline-flex items-center gap-3 bg-primary text-black font-black px-6 py-3 rounded-none uppercase text-sm tracking-tighter">
            <ShieldCheck size={20} />
            Verified Excellence
          </div>
          <p className="mt-6 text-white/30 text-xs font-mono">Sharp delivery, nationwide.</p>
        </div>
        
        <div className="grid gap-6">
          {stats.map((s, i) => (
            <div key={i} 
              style={{ transitionDelay: `${300 + i * 150}ms` }}
              className={`flex items-center gap-6 p-8 bg-white/5 border border-white/10 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <s.icon className="text-primary" size={32} />
              </div>
              <div>
                <p className="text-3xl font-black text-white tracking-tight leading-none">{s.number}</p>
                <p className="text-white/40 text-xs font-bold uppercase tracking-widest mt-1">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Products = () => {
  const { ref, isVisible } = useScrollReveal();
  const products = [
    { name: "Luxury Rigid Packaging", desc: "Premium magnetic-closure boxes for high-end retail and gifting.", price: "₦15,500", img: IMAGES.products[0] },
    { name: "Corporate Brand Kits", desc: "Unified business cards, letterheads, and folders with spot UV finishes.", price: "₦12,000", img: IMAGES.products[1] },
    { name: "Branded Souvenirs", desc: "Smart-modern corporate gifts that keep your brand in mind.", price: "₦4,500", img: IMAGES.products[2] }
  ];

  return (
    <section id="featured" ref={ref} className="py-28 bg-secondary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <h2 className="font-heading text-6xl font-black text-white">Featured Solutions</h2>
      </div>
      
      <div className={`flex gap-6 overflow-x-auto pb-12 px-6 snap-x snap-mandatory scrollbar-hide transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
        {products.map((p, i) => (
          <div key={i} className="snap-start shrink-0 w-[300px] md:w-[450px] group">
            <div className="relative h-[500px] overflow-hidden mb-8 border border-white/5">
              <SafeImage src={p.img} alt={p.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 right-8">
                <span className="text-primary font-black text-4xl block mb-2">{p.price}</span>
                <h3 className="font-heading text-2xl font-black text-white uppercase tracking-tighter leading-none">{p.name}</h3>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed pr-10">{p.desc}</p>
            <a href="#contact" className="inline-flex items-center gap-2 mt-6 text-primary font-black text-sm uppercase tracking-widest border-b-2 border-primary/20 pb-1 hover:border-primary transition-all">
              Order Now <ArrowRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

const Testimonials = () => {
  const { ref, isVisible } = useScrollReveal();
  const items = [
    { name: "Olumide Adebayo", text: "The packaging quality for my tech startup was world-class. Bomax truly understands precision.", role: "CEO, Vento Tech" },
    { name: "Chioma Okafor", text: "Fastest turnaround time in Lagos for luxury branded souvenirs. Highly recommended.", role: "Marketing Director" }
  ];

  return (
    <section ref={ref} className="py-28 px-6 bg-black relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-heading text-5xl font-black text-white mb-20 uppercase tracking-tighter">Client Feedback</h2>
        <div className="space-y-12">
          {items.map((t, i) => (
            <div key={i} 
              style={{ transitionDelay: `${i * 150}ms` }}
              className={`relative py-12 px-10 border border-white/5 bg-white/[0.02] transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'}`}>
              <p className="text-white/80 text-2xl md:text-3xl font-medium leading-tight mb-10 italic">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 bg-primary flex items-center justify-center text-black font-black text-xl">
                  {t.name.charAt(0)}
                </div>
                <div className="text-left">
                  <p className="font-black text-white uppercase tracking-tighter">{t.name}</p>
                  <p className="text-primary text-xs font-mono uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const { ref, isVisible } = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <section id="contact" ref={ref} className="py-32 px-6 bg-primary">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="font-heading text-7xl md:text-[8vw] font-black text-black leading-[0.8] tracking-tighter mb-10">Consult an Expert</h2>
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-black/80 font-black text-xl uppercase tracking-tighter">
              <Phone size={24} /> 234 814 723 5952
            </div>
            <div className="flex items-center gap-4 text-black/80 font-black text-xl uppercase tracking-tighter">
              <Mail size={24} /> hello@bomaxprint.com
            </div>
            <div className="flex items-center gap-4 text-black/80 font-black text-xl uppercase tracking-tighter">
              <MapPin size={24} /> Lagos, Nigeria
            </div>
          </div>
          <div className="mt-12 flex gap-6">
            <Instagram className="text-black hover:scale-110 transition-transform cursor-pointer" size={32} />
          </div>
        </div>

        <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
          {sent ? (
            <div className="bg-secondary p-12 text-center animate-scaleIn border border-white/10 shadow-2xl">
              <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mb-6 mx-auto">
                <CheckCheck size={40} className="text-black" />
              </div>
              <h3 className="font-heading text-3xl font-black text-white mb-3">Request Received</h3>
              <p className="text-white/60 max-w-sm mx-auto">Our specialists will review your print specifications and contact you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-secondary p-10 shadow-2xl border border-white/5">
              <h3 className="font-heading text-2xl font-black text-white mb-8 uppercase tracking-tighter">Project Briefing</h3>
              <div className="space-y-4">
                {['name', 'email', 'phone'].map(field => (
                  <input key={field}
                    type={field === 'email' ? 'email' : 'text'}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    required={field !== 'phone'}
                    onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 p-4 text-white placeholder-white/30 outline-none focus:border-primary transition-colors"
                  />
                ))}
                <textarea rows={4} placeholder="Describe your print needs" required
                  onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 p-4 text-white placeholder-white/30 outline-none focus:border-primary transition-colors resize-none"
                />
              </div>
              <button type="submit" disabled={loading}
                className="w-full mt-8 bg-primary text-black py-5 font-black uppercase tracking-widest text-sm hover:brightness-110 transition-all flex justify-center items-center gap-3">
                {loading ? <Loader2 className="animate-spin" /> : "Initiate Consultation"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-black py-20 px-6 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
      <div className="max-w-sm">
        <div className="bg-primary px-2 py-1 text-black font-black text-3xl inline-block mb-8">BOMAX</div>
        <p className="text-white/40 leading-relaxed mb-10">
          Precision in every print. From bespoke luxury packaging to global brand systems, we define the standard in Lagos.
        </p>
        <div className="text-[10px] font-mono tracking-[0.4em] text-primary uppercase">
          BN 7841896 • Established Excellence
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-20">
        <div>
          <h4 className="text-white font-black uppercase tracking-tighter mb-8">Navigation</h4>
          <ul className="space-y-4">
            {['Home', 'Services', 'Showcase', 'Contact'].map(l => (
              <li key={l}><a href={`#${l.toLowerCase()}`} className="text-white/40 hover:text-primary transition-colors text-sm uppercase font-bold tracking-widest">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-black uppercase tracking-tighter mb-8">Connect</h4>
          <ul className="space-y-4">
            <li><a href="https://wa.me/2348147235952" className="text-white/40 hover:text-primary transition-colors text-sm uppercase font-bold tracking-widest">WhatsApp</a></li>
            <li><a href="#" className="text-white/40 hover:text-primary transition-colors text-sm uppercase font-bold tracking-widest">Instagram</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-white/20 text-xs font-mono uppercase tracking-[0.2em]">© {new Date().getFullYear()} BOMAX PRINT. ALL RIGHTS RESERVED.</p>
      <p className="text-white/20 text-xs font-mono uppercase tracking-[0.2em]">Designed for Precision.</p>
    </div>
  </footer>
);

export default function Home() {
  return (
    <main className="relative">
      <Nav />
      <Hero />
      <Features />
      <Divider />
      <Gallery />
      <About />
      <Products />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
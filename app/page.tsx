'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Printer, 
  Layers, 
  Clock, 
  Cpu, 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  Instagram, 
  Loader2, 
  CheckCheck,
  Menu,
  X,
  ImageOff,
  Activity,
  Maximize,
  Box,
  Truck
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: textured
// Divider Style: D-GRID
// Typography Personality: mono-accent

const BRAND = {
  name: "Bomax Print",
  tagline: "ELEVATE YOUR BRAND WITH EXPERTISE",
  description: "Lagos-based print engineering specialists providing high-precision packaging, brand identity, and corporate media solutions with a focus on technical excellence.",
  signature: "BN 7841896",
  region: "nigeria",
  industry: "services"
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1760138270903-d95903188730?q=80&w=1080",
  products: [
    "https://images.unsplash.com/photo-1760138270903-d95903188730?q=80&w=1080",
    "https://images.unsplash.com/photo-1760138270903-d95903188730?q=80&w=1080",
    "https://images.unsplash.com/photo-1760138270903-d95903188730?q=80&w=1080",
    "https://images.unsplash.com/photo-1760138270903-d95903188730?q=80&w=1080"
  ]
};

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
      <div className={`flex items-center justify-center bg-zinc-900 border border-white/10 ${className}`}>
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

const DividerGrid = () => (
  <div className="py-10 border-y border-white/10 bg-black/20">
    <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-8 px-6">
      {['Precision', 'Quality', 'Scale', 'Expertise', 'Lagos'].map((word, i) => (
        <div key={i} className="flex items-center gap-3 text-white/40 text-xs font-mono tracking-[0.3em] uppercase">
          <div className="w-1.5 h-1.5 bg-[var(--accent)]" />
          {word}
        </div>
      ))}
    </div>
  </div>
);

// --- Sections ---

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      scrolled ? 'bg-black/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#hero" className="font-heading font-bold text-2xl tracking-tighter text-white flex items-center gap-2">
          <div className="w-10 h-10 bg-white text-black flex items-center justify-center font-black">B</div>
          <span className="hidden sm:inline">BOMAX PRINT</span>
        </a>
        
        <div className="hidden md:flex items-center gap-10">
          {[
            { name: "Services", href: "#products" },
            { name: "Workflow", href: "#process" },
            { name: "About", href: "#about" }
          ].map(link => (
            <a key={link.name} href={link.href} className="text-xs uppercase tracking-widest text-white/70 hover:text-[var(--accent)] transition-colors font-bold">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-[var(--accent)] text-black px-6 py-3 font-bold text-xs uppercase tracking-widest hover:brightness-110 transition-all">
            Initiate Request
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileOpen(true)}>
          <Menu size={24} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-[200] transition-transform duration-500 md:hidden ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="absolute inset-0 bg-black/60" onClick={() => setMobileOpen(false)} />
        <div className="absolute right-0 top-0 h-full w-[80%] bg-[var(--primary)] p-8 flex flex-col">
          <button className="self-end text-white mb-12" onClick={() => setMobileOpen(false)}>
            <X size={32} />
          </button>
          <div className="flex flex-col gap-8">
            <a href="#products" onClick={() => setMobileOpen(false)} className="text-2xl font-heading font-bold text-white">Services</a>
            <a href="#process" onClick={() => setMobileOpen(false)} className="text-2xl font-heading font-bold text-white">Workflow</a>
            <a href="#about" onClick={() => setMobileOpen(false)} className="text-2xl font-heading font-bold text-white">About</a>
            <a href="#contact" onClick={() => setMobileOpen(false)} className="bg-[var(--accent)] text-black px-6 py-4 font-bold text-center mt-12">Initiate Request</a>
          </div>
          <div className="mt-auto border-t border-white/20 pt-8">
            <p className="text-white/40 text-xs font-mono uppercase tracking-widest">{BRAND.signature}</p>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const typedText = useTypewriter(BRAND.tagline);
  
  return (
    <section id="hero" className="min-h-screen flex flex-col justify-center bg-black px-6 overflow-hidden relative border-b-8 border-[var(--primary)]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]" />
      <div className="absolute top-1/4 right-0 w-[40rem] h-[40rem] bg-[var(--primary)]/20 rounded-full blur-[140px] pointer-events-none" />
      
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <h1 className="font-heading text-[12vw] md:text-[8vw] font-black text-white leading-none tracking-tighter uppercase">
          {typedText}<span className="text-[var(--accent)] animate-pulse">_</span>
        </h1>
        <div className="mt-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-12 border-t border-white/10 pt-10">
          <div className="max-w-md">
            <p className="text-white/40 text-xs font-mono tracking-widest uppercase mb-4">Precision Print Engineering / Lagos Hub</p>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed font-medium">{BRAND.description}</p>
          </div>
          <div className="flex flex-col gap-4 shrink-0">
            <a href="#contact" className="bg-[var(--accent)] text-black px-12 py-5 font-black text-lg uppercase tracking-tight
              shadow-[8px_8px_0px_#9B1B30] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_#9B1B30] transition-all duration-200">
              Initiate Request
            </a>
            <p className="text-white/30 text-[10px] font-mono text-center uppercase tracking-widest">{BRAND.signature}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

const Features = () => {
  const { ref, isVisible } = useScrollReveal();
  const features = [
    { title: "Precision Print", description: "Micron-perfect alignment and color accuracy on every run.", icon: <Printer size={32} /> },
    { title: "Premium Stocks", description: "Vast selection of luxury papers, polymers, and board materials.", icon: <Maximize size={32} /> },
    { title: "Fast Turnaround", description: "Optimized workflow from design proofing to final delivery.", icon: <Clock size={32} /> },
    { title: "Eco-Inks", description: "Environmentally conscious printing using high-pigment sustainable inks.", icon: <Activity size={32} /> }
  ];

  return (
    <section ref={ref} className="py-28 px-6 bg-white text-black relative">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} style={{ transitionDelay: `${i * 120}ms` }}
              className={`p-8 border-2 border-black/5 hover:border-[var(--primary)] transition-all duration-500 bg-zinc-50 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}>
              <div className="text-[var(--primary)] mb-6">{f.icon}</div>
              <h3 className="font-heading text-2xl font-bold uppercase mb-4">{f.title}</h3>
              <p className="text-black/60 font-medium leading-relaxed">{f.description}</p>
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
    { name: "Product Packaging", description: "High-grade bespoke boxes and shopping bags engineered for durability.", price: "₦2,500/unit" },
    { name: "Brand Identity", description: "Professional graphic design including logos and brand guidelines.", price: "₦85,000" },
    { name: "Business Cards", description: "Spot UV or matte finished cards on 400gsm cardstock. Pack of 100.", price: "₦15,000" },
    { name: "Branded Souvenirs", description: "Corporate media essentials including water bottles and tech accessories.", price: "₦12,500" }
  ];

  return (
    <section ref={ref} id="products" className="py-28 px-6 bg-[var(--primary)] text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <p className="text-[var(--accent)] font-mono text-xs tracking-widest uppercase mb-4">Technical Catalog</p>
            <h2 className="font-heading text-5xl md:text-7xl font-black uppercase leading-none">Service Tiers</h2>
          </div>
          <p className="text-white/50 max-w-xs text-right font-mono text-sm leading-relaxed">
            Professional printing engineered for scale and brand impact.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {products.map((p, i) => (
            <div key={i} className={`p-10 bg-[var(--primary)] hover:bg-black/20 transition-all duration-500 group ${
              isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}>
              <div className="flex justify-between items-start mb-6">
                <span className="text-[var(--accent)] font-mono text-sm">0{i+1}</span>
                <span className="bg-white/10 px-3 py-1 text-[10px] uppercase font-bold tracking-widest group-hover:bg-[var(--accent)] group-hover:text-black transition-colors">Tier {i+1}</span>
              </div>
              <h3 className="font-heading text-3xl font-black uppercase mb-4">{p.name}</h3>
              <p className="text-white/60 mb-8 max-w-sm leading-relaxed">{p.description}</p>
              <div className="flex justify-between items-center border-t border-white/10 pt-8">
                <span className="text-2xl font-heading font-bold">{p.price}</span>
                <a href="#contact" className="text-[var(--accent)] hover:translate-x-2 transition-transform">
                  <ArrowRight />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const { ref, isVisible } = useScrollReveal();
  const steps = [
    { number: "01", title: "Blueprint", description: "Requirement analysis and technical specification drafting." },
    { number: "02", title: "Pre-Press", description: "Graphic design alignment and digital proofing for precision." },
    { number: "03", title: "Production", description: "High-velocity printing and structural packaging assembly." },
    { number: "04", title: "Logistics", description: "Quality control check and final delivery across Nigeria." }
  ];

  return (
    <section ref={ref} id="process" className="py-28 px-6 bg-[#0a0a0a] border-y border-white/5 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className={`font-heading text-5xl md:text-7xl font-black text-white mb-20 uppercase transition-all duration-700 ${
          isVisible ? 'opacity-100 skew-y-0 translate-y-0' : 'opacity-0 skew-y-2 translate-y-8'
        }`}>The Workflow</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-white/5 hidden md:block" />
          {steps.map((s, i) => (
            <div key={i} className="relative z-10 group">
              <div className="w-16 h-16 bg-white/5 border border-white/10 flex items-center justify-center font-heading font-black text-xl text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-black transition-all duration-500 mb-8">
                {s.number}
              </div>
              <h3 className="font-heading text-xl font-bold text-white uppercase mb-4 tracking-tighter">{s.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{s.description}</p>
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
    { number: "24/7", label: "Production Support" },
    { number: "100%", label: "Color Accuracy" },
    { number: "7k+", label: "Projects Delivered" }
  ];

  return (
    <section ref={ref} id="about" className="py-28 px-6 bg-white text-black overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
          <p className="text-[var(--primary)] font-mono text-xs tracking-widest uppercase mb-6">Established Lagos Expertise</p>
          <h2 className="font-heading text-5xl md:text-7xl font-black uppercase leading-[0.9] mb-10">The Bomax Standard</h2>
          <p className="text-black/60 text-lg font-medium leading-relaxed mb-12">
            Founded on the principles of technical precision and aesthetic excellence. We are a registered entity <span className="font-bold text-black">({BRAND.signature})</span> dedicated to upgrading the Nigerian print landscape through expertise and advanced technology.
          </p>
          <div className="grid grid-cols-3 gap-8 border-t border-black/10 pt-10">
            {stats.map((s, i) => (
              <div key={i} style={{ transitionDelay: `${i * 150}ms` }}
                className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                <p className="font-heading text-3xl font-black text-[var(--primary)]">{s.number}</p>
                <p className="text-black/40 text-[10px] uppercase font-bold tracking-widest mt-2 leading-tight">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className={`relative aspect-square group transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
          <div className="absolute -top-6 -right-6 w-full h-full border-2 border-[var(--primary)] -z-10 group-hover:top-0 group-hover:right-0 transition-all duration-500" />
          <SafeImage src={IMAGES.hero} alt="Bomax Technology" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
          <div className="absolute bottom-10 left-10 bg-white p-6 shadow-2xl">
            <Cpu size={40} className="text-[var(--primary)]" />
          </div>
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const { ref, isVisible } = useScrollReveal();
  const items = [
    { name: "Olumide Adebayo", text: "The packaging precision for our cosmetic line was beyond expectations. Truly technical and professional.", role: "CEO, Luminous Beauty" },
    { name: "Chidi Okoro", text: "Fastest turnaround for corporate souvenirs in Lagos. The branding is crisp and doesn't fade.", role: "Marketing Director" },
    { name: "Amaka Nnaji", text: "Bomax Print understands brand identity. Their design team captured our essence perfectly.", role: "Founder, Urban Eats" }
  ];

  return (
    <section ref={ref} className="py-28 px-6 bg-[var(--primary)] overflow-hidden">
      <div className="max-w-6xl mx-auto mb-20 text-center">
        <h2 className="font-heading text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">Client Logs</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {items.map((t, i) => (
          <div key={i} style={{ transitionDelay: `${i * 80}ms` }}
            className={`bg-black/20 p-10 border border-white/10 hover:border-[var(--accent)]/50 transition-all duration-500 group ${
              isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-6 blur-sm'
            }`}>
            <p className="text-white/80 text-lg italic mb-10 leading-relaxed">&ldquo;{t.text}&rdquo;</p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white text-black font-black flex items-center justify-center text-xl">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="font-heading font-bold text-white uppercase text-sm tracking-tight">{t.name}</p>
                <p className="text-[var(--accent)] text-[10px] font-mono tracking-widest uppercase">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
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
    <section id="contact" ref={ref} className="py-28 px-6 bg-white text-black relative">
      <div className="max-w-7xl mx-auto grid md:grid-cols-[1fr_1.4fr] gap-20">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
          <h2 className="font-heading text-5xl md:text-8xl font-black uppercase leading-none mb-10">Initiate Hub</h2>
          <p className="text-black/60 text-lg font-medium max-w-sm mb-12">Submit your technical specifications for a formal print quotation.</p>
          
          <div className="space-y-8">
            <a href="https://wa.me/2348147235952" className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-zinc-100 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-black/40">Whatsapp</p>
                <p className="font-bold">+234 814 723 5952</p>
              </div>
            </a>
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-zinc-100 flex items-center justify-center">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] font-mono uppercase tracking-widest text-black/40">Location</p>
                <p className="font-bold">Lagos, Nigeria</p>
              </div>
            </div>
          </div>
          
          <div className="mt-20 flex gap-6">
            <a href="#" className="text-black hover:text-[var(--primary)] transition-colors"><Instagram size={28} /></a>
          </div>
        </div>

        <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
          {sent ? (
            <div className="h-full flex flex-col items-center justify-center p-12 text-center animate-scaleIn bg-zinc-50 border-4 border-black border-dashed">
              <div className="w-24 h-24 bg-[var(--primary)] text-white flex items-center justify-center mb-8">
                <CheckCheck size={48} />
              </div>
              <h3 className="font-heading text-4xl font-black uppercase mb-4">Inquiry Logged</h3>
              <p className="text-black/60 max-w-xs font-medium">Sharp delivery of your quote is currently processing. Expect a response shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-50 p-10 border-2 border-black">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <input type="text" placeholder="Full Name" value={form.name} required
                  onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full bg-white border-2 border-black p-4 outline-none font-bold placeholder:text-black/30 focus:bg-zinc-100 transition-colors" />
                <input type="email" placeholder="Work Email" value={form.email} required
                  onChange={e => setForm({...form, email: e.target.value})}
                  className="w-full bg-white border-2 border-black p-4 outline-none font-bold placeholder:text-black/30 focus:bg-zinc-100 transition-colors" />
              </div>
              <input type="text" placeholder="Project Type" value={form.phone} required
                onChange={e => setForm({...form, phone: e.target.value})}
                className="w-full bg-white border-2 border-black p-4 outline-none font-bold placeholder:text-black/30 focus:bg-zinc-100 transition-colors" />
              <textarea rows={6} placeholder="Technical Specifications" value={form.message} required
                onChange={e => setForm({...form, message: e.target.value})}
                className="w-full bg-white border-2 border-black p-4 outline-none font-bold placeholder:text-black/30 focus:bg-zinc-100 resize-none transition-colors" />
              
              <button type="submit" disabled={loading}
                className="w-full bg-black text-white py-6 font-heading font-black text-xl uppercase tracking-tighter hover:bg-[var(--primary)] transition-all disabled:opacity-50">
                {loading ? <Loader2 className="animate-spin mx-auto" /> : "Log Inquiry"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-black py-20 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="md:col-span-2">
            <div className="font-heading font-bold text-3xl tracking-tighter text-white mb-8 flex items-center gap-3">
              <div className="w-12 h-12 bg-white text-black flex items-center justify-center font-black">B</div>
              BOMAX PRINT
            </div>
            <p className="text-white/40 max-w-md font-mono text-sm leading-relaxed uppercase tracking-tight mb-8">
              Sharp delivery of technical-precise printing and packaging solutions for the modern enterprise. Engineering brand physicals across Lagos and beyond.
            </p>
            <p className="text-[var(--accent)] font-mono text-xs uppercase tracking-widest">{BRAND.signature}</p>
          </div>
          <div>
            <h4 className="text-white font-black uppercase mb-8 font-heading">Navigation</h4>
            <ul className="space-y-4 text-sm font-mono text-white/40 uppercase tracking-widest">
              <li><a href="#products" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Workflow</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Request Hub</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black uppercase mb-8 font-heading">Contact</h4>
            <ul className="space-y-4 text-sm font-mono text-white/40 uppercase tracking-widest">
              <li>Lagos, Nigeria</li>
              <li>+234 814 723 5952</li>
              <li>@bomax_print</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-white/5 gap-6">
          <p className="text-white/20 text-[10px] font-mono uppercase tracking-[0.4em]">
            &copy; {new Date().getFullYear()} Bomax Print Engineering. All Rights Reserved.
          </p>
          <div className="flex gap-4">
            <div className="w-2 h-2 rounded-full bg-[var(--primary)]" />
            <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            <div className="w-2 h-2 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function Page() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <DividerGrid />
      <Features />
      <Products />
      <Process />
      <About />
      <DividerGrid />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
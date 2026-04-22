'use client';

// DESIGN DECISIONS:
// Layout Energy: editorial
// Depth Treatment: layered
// Divider Style: D-RULE
// Typography Personality: refined

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Package, 
  PenTool, 
  Printer, 
  Gift, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Menu, 
  X, 
  ImageOff, 
  CheckCheck, 
  Loader2,
  Instagram,
  ChevronRight
} from 'lucide-react';

// --- Types ---
interface SectionProps {
  isVisible: boolean;
}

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
      <div className={`flex items-center justify-center bg-accent/5 ${className}`}>
        <ImageOff size={24} className="text-accent/20" />
      </div>
    );
  }
  return (
    <Image 
      src={src} 
      alt={alt} 
      fill={fill}
      width={!fill ? (width ?? 800) : undefined}
      height={!fill ? (height ?? 600) : undefined}
      className={className} 
      priority={priority}
      onError={() => setError(true)} 
    />
  );
}

const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { name: "Services", href: "#features" },
    { name: "Showcase", href: "#gallery" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${
      scrolled ? 'bg-primary/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-secondary flex items-center justify-center text-primary font-black text-xl rounded-lg group-hover:rotate-6 transition-transform">B</div>
          <span className="font-heading font-extrabold text-2xl tracking-tighter text-accent">BOMAX</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map(link => (
            <a key={link.name} href={link.href} className="text-sm font-semibold uppercase tracking-widest text-accent/70 hover:text-secondary transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="bg-accent text-primary px-6 py-2.5 rounded-full text-sm font-bold hover:bg-secondary transition-all">
            Start a Project
          </a>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setMobileOpen(true)} className="md:hidden text-accent">
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-accent z-[60] transition-transform duration-500 transform ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-8">
          <div className="flex justify-between items-center mb-16">
            <span className="font-heading font-black text-primary text-2xl">BOMAX</span>
            <button onClick={() => setMobileOpen(false)} className="text-primary">
              <X size={32} />
            </button>
          </div>
          <div className="flex flex-col gap-8">
            {links.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setMobileOpen(false)}
                className="text-4xl font-heading font-bold text-primary hover:text-secondary transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="mt-auto">
            <a href="#contact" onClick={() => setMobileOpen(false)} className="block text-center bg-primary text-accent py-5 rounded-2xl font-black text-lg">
              Get Started
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

const ContactForm = () => {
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
      <div className="bg-primary p-12 rounded-3xl border border-secondary/20 text-center animate-scaleIn">
        <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCheck size={32} className="text-secondary" />
        </div>
        <h3 className="text-2xl font-heading font-black mb-4">Project Received!</h3>
        <p className="text-accent/60">Thank you for choosing Bomax. Our creative team will reach out within 24 hours.</p>
        <button onClick={() => setSent(false)} className="mt-8 text-secondary font-bold underline">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-primary/50 backdrop-blur-md p-8 sm:p-10 rounded-3xl border border-accent/10 shadow-xl space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input 
          placeholder="Name" 
          required 
          className="bg-white border border-accent/10 rounded-xl px-5 py-4 text-accent outline-none focus:border-secondary transition-all"
          onChange={e => setForm({...form, name: e.target.value})}
        />
        <input 
          type="email" 
          placeholder="Email" 
          required 
          className="bg-white border border-accent/10 rounded-xl px-5 py-4 text-accent outline-none focus:border-secondary transition-all"
          onChange={e => setForm({...form, email: e.target.value})}
        />
      </div>
      <input 
        placeholder="Phone Number" 
        className="w-full bg-white border border-accent/10 rounded-xl px-5 py-4 text-accent outline-none focus:border-secondary transition-all"
        onChange={e => setForm({...form, phone: e.target.value})}
      />
      <textarea 
        rows={4} 
        placeholder="Tell us about your project..." 
        required 
        className="w-full bg-white border border-accent/10 rounded-xl px-5 py-4 text-accent outline-none focus:border-secondary transition-all resize-none"
        onChange={e => setForm({...form, message: e.target.value})}
      />
      <button 
        type="submit" 
        disabled={loading}
        className="w-full bg-secondary text-primary py-5 rounded-xl font-black text-lg hover:brightness-105 transition-all flex justify-center items-center gap-3 disabled:opacity-50"
      >
        {loading ? <Loader2 className="animate-spin" /> : "Send Inquiry"}
        {!loading && <ArrowRight size={20} />}
      </button>
    </form>
  );
};

export default function Home() {
  const brand = {
    name: "Bomax Print",
    tagline: "Printing & Packaging Made Simple.",
    description: "Lagos' premier partner for custom packaging and digital print excellence, delivered with a modern, minimalist touch.",
    industry: "services"
  };

  const images = {
    hero: "https://images.unsplash.com/photo-1746280978299-3e9a8ba5fae9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    p1: "https://images.unsplash.com/photo-1718670013988-c6e3edb92345?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    p2: "https://images.unsplash.com/photo-1495846414472-6696652d955f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    p3: "https://images.unsplash.com/photo-1546313960-15422d64201a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    p4: "https://images.unsplash.com/photo-1718670013921-2f144aba173a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    gallery: [
      "https://images.unsplash.com/photo-1759563876829-47c081a2afd9?q=80&w=800",
      "https://images.unsplash.com/photo-1718670013988-c6e3edb92345?q=80&w=800",
      "https://images.unsplash.com/photo-1495846414472-6696652d955f?q=80&w=800",
      "https://images.unsplash.com/photo-1546313960-15422d64201a?q=80&w=800",
      "https://images.unsplash.com/photo-1713873010288-c4617fc2b15b?q=80&w=800",
      "https://images.unsplash.com/photo-1607614564906-234871d9608f?q=80&w=800"
    ]
  };

  const features = [
    { title: "Custom Packaging", description: "Tailored structural designs that protect and present your products beautifully.", icon: <Package size={24} /> },
    { title: "Graphic Design", description: "Creative visual storytelling that aligns perfectly with your brand identity.", icon: <PenTool size={24} /> },
    { title: "Digital Print", description: "Fast, high-fidelity printing for small to large scale marketing collateral.", icon: <Printer size={24} /> },
    { title: "Corporate Gifts", description: "Memorable merchandise designed to keep your brand top-of-mind.", icon: <Gift size={24} /> }
  ];

  const products = [
    { name: "Custom Product Packaging", price: "₦45,000", desc: "High-quality, eco-friendly boxes tailored to your brand dimensions.", img: images.p1 },
    { name: "Premium Business Cards", price: "₦15,000", desc: "Matte-finish cards with spot UV options for a lasting first impression.", img: images.p2 },
    { name: "Branded Corporate Gifts", price: "₦12,500", desc: "Curated gift sets including journals, pens, and tech accessories.", img: images.p3 },
    { name: "Marketing Flyers", price: "₦25,000", desc: "Vibrant, double-sided digital prints on premium 150gsm paper.", img: images.p4 }
  ];

  const heroRev = useScrollReveal();
  const featRev = useScrollReveal();
  const prodRev = useScrollReveal();
  const galleryRev = useScrollReveal();
  const contactRev = useScrollReveal();

  return (
    <main id="home" className="relative">
      <Nav />

      {/* HERO - HR-C Variant */}
      <section ref={heroRev.ref} className="min-h-screen grid md:grid-cols-[1.1fr_0.9fr] items-stretch bg-primary overflow-hidden">
        <div className="flex flex-col justify-center px-8 md:px-20 py-32">
          <h1 className={`font-heading text-5xl md:text-[5rem] font-extrabold text-accent leading-[1] tracking-tighter transition-all duration-1000 ${heroRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
            {brand.tagline}
          </h1>
          <p className={`text-accent/60 mt-8 text-xl max-w-lg leading-relaxed transition-all duration-1000 delay-200 ${heroRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            Modern solutions for brands that value quality. We transform your concepts into premium physical experiences with precision and care.
          </p>
          <div className={`flex gap-4 mt-12 transition-all duration-1000 delay-400 ${heroRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <a href="#contact" className="bg-secondary text-primary px-10 py-5 font-black text-lg hover:brightness-105 transition-all shadow-lg rounded-2xl">
              Start a Project
            </a>
          </div>
          <div className="mt-20 flex gap-12 border-t border-accent/10 pt-10">
            <div>
              <p className="font-heading text-4xl font-black text-accent">500+</p>
              <p className="text-accent/40 text-xs uppercase tracking-[0.2em] mt-1 font-bold">Clients Served</p>
            </div>
            <div>
              <p className="font-heading text-4xl font-black text-accent">48h</p>
              <p className="text-accent/40 text-xs uppercase tracking-[0.2em] mt-1 font-bold">Avg Turnaround</p>
            </div>
          </div>
        </div>
        <div className={`relative min-h-[40vh] md:min-h-full overflow-hidden transition-all duration-1000 ${heroRev.isVisible ? 'opacity-100' : 'opacity-0 scale-105'}`}>
          <SafeImage src={images.hero} alt="Bomax Print Showreel" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-transparent hidden md:block" />
        </div>
      </section>

      {/* DIVIDER */}
      <div className="py-12 flex items-center gap-8 px-8 max-w-7xl mx-auto">
        <div className="flex-1 h-px bg-accent/10" />
        <span className="text-secondary font-bold text-[10px] tracking-[0.5em] uppercase whitespace-nowrap">Sharp delivery, nationwide.</span>
        <div className="flex-1 h-px bg-accent/10" />
      </div>

      {/* FEATURES - F-NUMBERED variant */}
      <section id="features" ref={featRev.ref} className="py-28 px-6 bg-primary">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <h2 className="font-heading text-5xl md:text-6xl font-black text-accent max-w-md leading-none">Our Printing Services</h2>
            <p className="text-accent/40 max-w-xs text-lg">End-to-end solutions for your business needs, delivered with precision.</p>
          </div>
          <div className="divide-y divide-accent/10 border-t border-accent/10">
            {features.map((f, i) => (
              <div 
                key={i} 
                className={`group py-12 flex flex-col md:flex-row items-center gap-10 transition-all duration-700 ${featRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <span className="font-heading text-secondary/30 text-6xl font-black shrink-0 w-24">0{i + 1}</span>
                <div className="flex-1 text-center md:text-left">
                  <h3 className="font-heading text-3xl font-extrabold text-accent group-hover:text-secondary transition-colors">{f.title}</h3>
                  <p className="text-accent/50 mt-2 text-lg max-w-xl">{f.description}</p>
                </div>
                <div className="w-16 h-16 rounded-full border border-accent/10 flex items-center justify-center text-accent/30 group-hover:bg-secondary group-hover:text-primary group-hover:border-secondary transition-all">
                  {f.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS - P-STAGGER variant */}
      <section ref={prodRev.ref} className="py-28 px-6 bg-accent/5">
        <div className="max-w-6xl mx-auto space-y-32">
          <div className="text-center max-w-2xl mx-auto mb-24">
            <h2 className="font-heading text-5xl md:text-6xl font-black text-accent">Popular Solutions</h2>
            <p className="mt-4 text-accent/50 text-lg">Elevate your brand presence with our signature products.</p>
          </div>

          {products.map((p, i) => (
            <div 
              key={i} 
              className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-16 md:gap-24 transition-all duration-1000 ${prodRev.isVisible ? 'opacity-100' : 'opacity-0 translate-y-20'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-full md:w-1/2 group relative">
                <div className="aspect-[4/3] relative rounded-3xl overflow-hidden shadow-2xl">
                  <SafeImage src={p.img} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className={`absolute -bottom-8 ${i % 2 === 0 ? '-right-8' : '-left-8'} w-48 h-48 bg-secondary/10 rounded-full blur-3xl -z-10`} />
              </div>
              <div className="w-full md:w-1/2">
                <span className="text-secondary font-black text-sm uppercase tracking-widest block mb-4">Premium Selection</span>
                <h3 className="font-heading text-4xl md:text-5xl font-extrabold text-accent leading-tight">{p.name}</h3>
                <p className="text-accent/50 mt-6 text-xl leading-relaxed">{p.desc}</p>
                <div className="mt-10 flex items-center gap-8">
                  <span className="text-3xl font-black text-accent">{p.price}</span>
                  <a href="#contact" className="inline-flex items-center gap-3 font-bold text-secondary border-b-2 border-secondary/20 pb-1 hover:gap-5 transition-all">
                    Order Now <ChevronRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY - Masonry */}
      <section id="gallery" ref={galleryRev.ref} className="py-28 px-6 bg-primary">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-16">
            <h2 className="font-heading text-5xl font-black text-accent">The Showcase</h2>
            <div className="hidden md:flex gap-1">
              {[1,2,3,4].map(i => <div key={i} className="w-2 h-2 rounded-full bg-secondary" />)}
            </div>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {images.gallery.map((src, i) => (
              <div 
                key={i} 
                className={`break-inside-avoid relative rounded-2xl overflow-hidden group transition-all duration-700 ${galleryRev.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <SafeImage src={src} alt={`Showcase ${i}`} width={500} height={700} className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-accent/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                   <span className="text-primary font-bold tracking-widest text-sm uppercase">View Project</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT - C2 Variant */}
      <section id="contact" ref={contactRev.ref} className="relative py-32 overflow-hidden bg-primary">
        <div className="absolute inset-0 bg-secondary" />
        <div className="absolute inset-0 bg-primary [clip-path:polygon(0_0,65%_0,40%_100%,0_100%)] hidden md:block" />
        
        <div className="relative z-10 max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className={`transition-all duration-1000 ${contactRev.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'}`}>
            <h2 className="font-heading text-6xl md:text-8xl font-black text-accent md:text-accent leading-[0.9] mb-12">
              Let&apos;s Create Together.
            </h2>
            <div className="space-y-6 text-accent/60 font-medium text-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center text-accent"><MapPin size={20} /></div>
                <span>Lagos, Nigeria</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center text-accent"><Phone size={20} /></div>
                <span>+234 814 723 5952</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center text-accent"><Instagram size={20} /></div>
                <span>@bomax_print</span>
              </div>
            </div>
          </div>
          <div className={`transition-all duration-1000 delay-300 ${contactRev.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'}`}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-accent py-20 px-8 text-primary/80">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-8 h-8 bg-secondary flex items-center justify-center text-primary font-black rounded">B</div>
              <span className="font-heading font-black text-2xl tracking-tighter text-primary">BOMAX</span>
            </div>
            <p className="text-primary/50 text-lg max-w-sm leading-relaxed mb-10">
              Lagos&apos; premier partner for custom packaging and digital print excellence.
            </p>
            <div className="flex gap-4">
               <a href="https://wa.me/2348147235952" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all"><Phone size={20} /></a>
               <a href="https://instagram.com/bomax_print" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-secondary hover:text-primary transition-all"><Instagram size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="font-heading font-bold text-primary mb-6 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-secondary transition-colors">Home</a></li>
              <li><a href="#features" className="hover:text-secondary transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-secondary transition-colors">Showcase</a></li>
              <li><a href="#contact" className="hover:text-secondary transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-primary mb-6 uppercase tracking-widest text-sm">Contact Info</h4>
            <p className="mb-4">Lagos, Nigeria</p>
            <p className="mb-4">+234 814 723 5952</p>
            <p>wa.me/2348147235952</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-primary/30">&copy; {new Date().getFullYear()} Bomax Print Solutions. All rights reserved.</p>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-primary/30">
            <span>Privacy</span>
            <span>Terms</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
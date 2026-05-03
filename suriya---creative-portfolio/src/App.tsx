/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  Camera, 
  Instagram, 
  Linkedin, 
  Mail, 
  Play, 
  Plus, 
  Sparkles, 
  Twitter, 
  Video, 
  Zap,
  Globe,
  Award,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-black/90 backdrop-blur-xl py-4 border-b border-white/5" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display font-bold tracking-tighter"
        >
          SURIYA<span className="text-brand-blue">.</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10 text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">
          {["Work", "About", "Services", "Contact"].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors relative group">
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-brand-blue group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <a href="#contact" className="px-6 py-2.5 bg-brand-blue text-white rounded-full hover:bg-brand-red hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)]">
            Hire Me
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-10 md:hidden"
          >
            {["Work", "About", "Services", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-4xl font-display font-bold uppercase text-white hover:text-brand-blue transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </a>
            ))}
            <button className="absolute top-8 right-8 text-white" onClick={() => setIsOpen(false)}>
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-grid">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-brand-blue/10 rounded-full blur-[140px]" 
        />
        <motion.div 
          animate={{ x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-brand-red/10 rounded-full blur-[140px]" 
        />
      </div>

      <motion.div style={{ y, opacity }} className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 border border-white/10 rounded-full text-[10px] uppercase tracking-[0.2em] font-medium bg-white/5 backdrop-blur-sm text-white/80 mb-10 glow-blue"
        >
          <Sparkles size={12} className="text-brand-blue" />
          The New Era of Content
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-7xl md:text-[140px] font-display font-bold leading-[0.8] tracking-tighter mb-14 uppercase"
        >
          <span className="block">Pure</span>
          <span className="block text-brand-blue drop-shadow-[0_0_30px_rgba(37,99,235,0.4)]">Energy<span className="text-brand-red">.</span></span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/40 font-light mb-14 leading-relaxed text-balance"
        >
          Architecting high-engagement product visuals, viral UGC narratives, and aggressive social marketing for the digital-forward brands.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8"
        >
          <a href="#work" className="group relative px-12 py-5 bg-white text-black font-black uppercase tracking-[0.2em] text-[10px] rounded-full overflow-hidden transition-all hover:pr-14 hover:shadow-[0_0_40px_rgba(255,255,255,0.2)]">
            <span className="relative z-10 flex items-center gap-2">
              Launch Portfolio <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
            </span>
          </a>
          <a href="#contact" className="text-[10px] uppercase tracking-[0.3em] font-black hover:text-brand-red transition-colors border-b border-transparent hover:border-brand-red pb-1">
            Build Something Great
          </a>
        </motion.div>
      </motion.div>

      {/* Floating Indicators */}
      <div className="absolute bottom-12 left-12 hidden lg:block">
        <div className="flex items-center gap-4">
          <div className="w-12 h-[1px] bg-white/20" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-brand-blue font-bold">Scroll to Explore</span>
        </div>
      </div>
    </section>
  );
};

const Intro = () => {
  return (
    <section id="about" className="py-40 bg-[#050505] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-blue/[0.02] -skew-x-12 translate-x-1/2" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-blue mb-6 block">01 / Concept</span>
            <h2 className="text-5xl md:text-6xl font-display font-bold tracking-tighter leading-[0.9] uppercase">
              Beyond <br /> Static <br /> <span className="text-brand-red">Pixels.</span>
            </h2>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex flex-col gap-10"
          >
            <p className="text-2xl md:text-4xl font-light leading-[1.1] tracking-tight text-white/80">
              I catalyze brand growth through <span className="text-white font-medium italic underline decoration-brand-blue underline-offset-8">emotional visuals</span>. My work isn't just content; it's a strategic weapon for engagement.
            </p>
            <div className="h-[1px] w-40 bg-gradient-to-r from-brand-blue to-transparent" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-6">
              {[
                { label: "Vibe", value: "Premium" },
                { label: "Target", value: "Global" },
                { label: "Focus", value: "Conversion" },
                { label: "Method", value: "Radical" },
              ].map((stat) => (
                <div key={stat.label} className="group">
                  <div className="text-2xl font-display font-bold group-hover:text-brand-blue transition-colors uppercase">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest font-black text-white/30">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const PortfolioSection = () => {
  const projects = [
    {
      id: "01",
      title: "Neon Pulse",
      client: "Aura Audio",
      type: "Product Film",
      image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=1200",
      accent: "blue"
    },
    {
      id: "02",
      title: "Rogue Spirit",
      client: "Vesta Apparel",
      type: "UGC Campaign",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200",
      accent: "red"
    },
    {
      id: "03",
      title: "Core Minimal",
      client: "Zenith Watch",
      type: "Studio Static",
      image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&q=80&w=1200",
      accent: "blue"
    },
    {
      id: "04",
      title: "Evo Tech",
      client: "Origin 1",
      type: "Ad Creative",
      image: "https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&q=80&w=1200",
      accent: "red"
    }
  ];

  return (
    <section id="work" className="py-40 relative">
       {/* Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-blue/5 blur-[120px]" />
      
      <div className="max-w-7xl mx-auto px-6 mb-32">
        <div className="grid lg:grid-cols-2 items-end gap-10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-white/20 mb-6 block">Legacy Works</span>
            <h2 className="text-6xl md:text-8xl font-display font-bold leading-none tracking-tighter uppercase">Selection<span className="text-brand-blue">.</span></h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-white/40 font-light text-lg">High-octane visual curation where every frame is meticulously engineered for maximum psychological impact.</p>
            <div className="flex gap-4">
              <div className="w-12 h-[1px] bg-brand-red mt-3" />
              <div className="text-[10px] uppercase font-bold tracking-widest text-white/60">40+ Brands Trusted Us</div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20">
        {projects.map((project, idx) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="group relative"
          >
            <div className="relative aspect-[1/1.2] overflow-hidden rounded-3xl mb-10 border border-white/5 bg-white/5">
              <motion.img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                whileHover={{ scale: 1.05 }}
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${project.accent === 'blue' ? 'from-brand-blue/60' : 'from-brand-red/60'} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="absolute bottom-10 left-10 opacity-0 group-hover:opacity-100 transform translate-y-10 group-hover:translate-y-0 transition-all duration-500">
                <div className="px-6 py-3 bg-white text-black font-black uppercase text-[10px] tracking-[0.3em] rounded-full shadow-2xl">
                  Inspect Project
                </div>
              </div>

              <div className="absolute top-10 right-10">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border ${project.accent === 'blue' ? 'border-brand-blue' : 'border-brand-red'} text-white backdrop-blur-md`}>
                   <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                </div>
              </div>
            </div>
            <div className="px-2">
              <span className={`text-[10px] uppercase tracking-widest font-black ${project.accent === 'blue' ? 'text-brand-blue' : 'text-brand-red'} mb-3 block`}>{project.type}</span>
              <h3 className="text-4xl font-display font-bold uppercase tracking-tight group-hover:tracking-widest transition-all duration-500 flex items-center gap-4">
                {project.title}
                <div className={`h-px w-0 group-hover:w-20 ${project.accent === 'blue' ? 'bg-brand-blue' : 'bg-brand-red'} transition-all duration-500`} />
              </h3>
              <div className="mt-2 text-white/20 font-mono text-xs uppercase tracking-tighter">— {project.client}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const SkillsSection = () => {
  const skills = [
    { name: "Surgical Imagery", icon: <Camera size={20} />, color: "blue" },
    { name: "Viral Hooking", icon: <Zap size={20} />, color: "red" },
    { name: "Strategic Growth", icon: <Globe size={20} />, color: "blue" },
    { name: "Identity Craft", icon: <Sparkles size={20} />, color: "red" },
    { name: "Master Editing", icon: <Play size={20} />, color: "blue" },
    { name: "Market Scrying", icon: <Award size={20} />, color: "red" },
  ];

  return (
    <section className="py-20 bg-white text-black overflow-hidden relative">
      <div className="flex whitespace-nowrap animate-marquee-fast">
        {Array(3).fill(null).map((_, i) => (
          <div key={i} className="flex gap-20 items-center px-10">
            {skills.map((skill) => (
              <div key={skill.name} className="flex items-center gap-6 group">
                <div className={`text-4xl md:text-6xl font-display font-black uppercase tracking-tighter ${skill.color === 'blue' ? 'text-brand-blue' : 'text-brand-red'} transition-all duration-300 group-hover:text-black`}>
                  {skill.name}
                </div>
                <div className="w-4 h-4 rounded-full bg-black/10" />
              </div>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes marquee-fast {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.33%); }
        }
        .animate-marquee-fast {
          animation: marquee-fast 20s linear infinite;
        }
      `}</style>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    {
      title: "Bespoke Photography",
      color: "brand-blue",
      desc: "High-end product elevation using advanced lighting and proprietary post-production workflows.",
    },
    {
      title: "UGC Laboratory",
      color: "brand-red",
      desc: "Creating calculated 'raw' content that builds immediate trust and astronomical engagement.",
    },
    {
      title: "Brand Inception",
      color: "brand-blue",
      desc: "End-to-end creative direction to redefine how your audience perceives your value.",
    }
  ];

  return (
    <section id="services" className="py-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-10 mb-32">
          <div className="max-w-xl">
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-red mb-6 block">Value Proposiiton</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-[0.9]">The SURIYA <br /> Ecosystem<span className="text-brand-blue">.</span></h2>
          </div>
          <div className="w-20 h-20 rounded-2xl border border-white/10 flex items-center justify-center animate-spin-slow">
            <Zap className="text-brand-blue" />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div 
              key={service.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ y: -10 }}
              className="p-12 bg-white/[0.03] border border-white/5 rounded-[40px] hover:border-white/20 transition-all duration-500 relative group overflow-hidden"
            >
              <div className={`absolute top-0 right-0 w-32 h-32 bg-${service.color}/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 group-hover:scale-150 transition-transform duration-700`} />
              
              <div className="text-6xl font-display font-black text-white/5 mb-10 group-hover:text-white/20 transition-colors">
                0{idx + 1}
              </div>
              <h3 className="text-3xl font-display font-bold uppercase tracking-tight mb-6 group-hover:text-brand-blue transition-colors">
                {service.title}
              </h3>
              <p className="text-white/40 font-light leading-relaxed mb-10">
                {service.desc}
              </p>
              
              <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.3em] text-white/80 group-hover:text-white transition-colors cursor-pointer">
                Learn Protocol <ChevronRight size={14} className="group-hover:translate-x-2 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <style>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  );
};

const Timeline = () => {
  const events = [
    { year: "Emerge", title: "Visual Awakening", color: "blue", desc: "Forging the eye in the fires of street culture and raw photography." },
    { year: "Ascend", title: "Commercial Mastery", color: "red", desc: "Securing the first fleet of blue-chip clients and high-end studio projects." },
    { year: "Scale", title: "UGC Domination", color: "blue", desc: "Revolutionizing the short-form landscape with narrative-driven viral content." },
    { year: "Today", title: "The Collective", color: "red", desc: "SURIYA evolves into a full-scale creative powerhouse for high-growth brands." },
  ];

  return (
    <section className="py-40 bg-[#000000] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1.5fr_3fr] gap-32">
          <div className="sticky top-40 h-fit">
            <span className="text-[10px] uppercase tracking-[0.4em] font-black text-brand-blue mb-6 block">04 / Evolution</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold uppercase tracking-tighter leading-none mb-10">Timeline <br /> & Impact<span className="text-brand-red">.</span></h2>
            <div className={`p-8 border border-white/5 bg-white/[0.02] rounded-3xl glow-blue`}>
               <p className="text-white/40 text-sm font-light italic leading-relaxed">"History is built by those who see what others ignore. We don't follow trends; we define the timeline."</p>
            </div>
          </div>
          <div className="relative space-y-32">
            <div className="absolute left-[23px] top-0 bottom-0 w-px bg-white/5" />
            {events.map((event, idx) => (
              <motion.div 
                key={event.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="relative pl-24 group"
              >
                <div className={`absolute left-0 top-0 w-12 h-12 rounded-full flex items-center justify-center border border-white/10 group-hover:bg-${event.color === 'blue' ? 'brand-blue' : 'brand-red'} transition-all duration-500 bg-black z-10`}>
                  <div className={`w-3 h-3 rounded-full ${event.color === 'blue' ? 'bg-brand-blue' : 'bg-brand-red'} group-hover:bg-white`} />
                </div>
                <div className={`text-sm font-mono tracking-widest ${event.color === 'blue' ? 'text-brand-blue' : 'text-brand-red'} font-bold mb-6`}>{event.year}</div>
                <h4 className="text-4xl font-display font-bold uppercase tracking-tight mb-6 group-hover:translate-x-4 transition-transform duration-500">{event.title}</h4>
                <p className="text-xl text-white/40 font-light max-w-xl leading-relaxed">{event.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="py-40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-brand-blue rounded-[60px] p-12 md:p-32 overflow-hidden relative shadow-[0_0_100px_rgba(37,99,235,0.2)]">
           {/* Decor */}
           <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-white/20 rounded-full blur-[160px]" 
           />
           <div className="absolute inset-0 bg-grid opacity-10" />

           <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
              <div>
                <span className="text-[10px] uppercase tracking-[0.4em] font-black text-white/60 mb-10 block">05 / Contact</span>
                <h2 className="text-6xl md:text-8xl font-display font-bold text-white leading-[0.85] tracking-tighter uppercase mb-16">
                  Ignite Your <br /> Narrative<span className="text-brand-red">.</span>
                </h2>
                <div className="space-y-12">
                   <div className="group cursor-pointer">
                      <div className="text-[10px] uppercase font-black tracking-widest text-white/40 mb-2">Direct Terminal</div>
                      <div className="text-3xl font-display font-bold text-white group-hover:text-brand-red transition-colors underline decoration-white/20 underline-offset-8">hello@suriya.studio</div>
                   </div>
                   <div className="flex gap-10">
                      {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                        <div key={i} className="w-14 h-14 rounded-2xl bg-white/10 hover:bg-white hover:text-brand-blue flex items-center justify-center transition-all duration-300">
                          <Icon size={24} />
                        </div>
                      ))}
                   </div>
                </div>
              </div>

              <div className="bg-black/20 backdrop-blur-xl p-10 md:p-14 rounded-[40px] border border-white/10">
                <form className="space-y-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/40">Transmission Origin</label>
                    <input type="text" className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors text-white font-medium" placeholder="Identity Name" />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/40">Sector Category</label>
                    <select className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-brand-red transition-colors text-white font-medium appearance-none">
                      <option className="bg-black">Product Photography</option>
                      <option className="bg-black">UGC Development</option>
                      <option className="bg-black">Strategic Growth</option>
                      <option className="bg-black">Full Brand Genesis</option>
                    </select>
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] uppercase font-black tracking-widest text-white/40">Mission Parameters</label>
                    <textarea rows={3} className="w-full bg-transparent border-b border-white/20 py-4 focus:outline-none focus:border-white transition-colors resize-none text-white font-medium" placeholder="Define the objective..." />
                  </div>
                  <button className="w-full py-6 bg-white text-brand-blue rounded-full font-black uppercase tracking-[0.2em] text-[10px] hover:bg-brand-red hover:text-white transition-all duration-500 shadow-2xl">
                    Initiate Connection
                  </button>
                </form>
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-24 bg-black border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-16 mb-24">
          <div className="text-4xl font-display font-bold tracking-tighter">SURIYA<span className="text-brand-blue">.</span></div>
          <div className="flex flex-wrap justify-center gap-12 text-[10px] uppercase tracking-[0.3em] font-black text-white/30">
            {["Case Studies", "The Method", "Archive", "Legals", "Privacy"].map(link => (
              <a key={link} href="#" className="hover:text-brand-red transition-colors duration-300">{link}</a>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] uppercase tracking-widest text-white/10 font-medium">
          <p>© 2024 SURIYA Global Intelligence. No Rights Reserved — Steal the Vibe.</p>
          <div className="flex items-center gap-4">
             <div className="w-2 h-2 rounded-full bg-brand-blue animate-pulse" />
             <span>Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="relative font-sans text-white bg-[var(--color-bg-dark)] scroll-smooth">
      <Navbar />
      <Hero />
      <Intro />
      <PortfolioSection />
      <SkillsSection />
      <ServicesSection />
      <Timeline />
      <Contact />
      <Footer />
      
      {/* Microcopy & Documentation Component (Hidden in UI) */}
      <div className="sr-only">
        <h2>Documentation & Style Guide</h2>
        <div>
          <h3>Tone Guide</h3>
          <p>Cinematic, Professional, Confident, Direct.</p>
        </div>
        <div>
          <h3>Image Alt Texts</h3>
          <ul>
            <li>Hero: Abstract representation of light and motion.</li>
            <li>Portfolio 1: Product shot of high-end skincare bottles with dramatic lighting.</li>
            <li>Portfolio 2: Active shot of urban streetwear and sneakers in motion.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}


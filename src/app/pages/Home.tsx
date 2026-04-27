import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import {
  Code2, Cloud, Smartphone, BarChart3, Shield,
  ArrowRight, Zap, Globe, Users, CheckCircle, Star,
  Landmark, ShieldCheck
} from "lucide-react";
import { AnimatedSection, StaggerChildren, fadeUpVariant, GlowOrb } from "../components/AnimatedSection";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useTheme } from "../context/ThemeContext";

const heroImg = "https://images.unsplash.com/photo-1769899107195-f4b2f3d72beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB0ZWNobm9sb2d5JTIwZGlnaXRhbCUyMGlubm92YXRpb24lMjBkYXJrfGVufDF8fHx8MTc3Mjc3NTkzN3ww&ixlib=rb-4.1.0&q=80&w=1080";
const dashboardImg = "https://images.unsplash.com/photo-1759661966728-4a02e3c6ed91?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzI3MjAzODN8MA&ixlib=rb-4.1.0&q=80&w=1080";

const heroPhotos = [
  {
    darkSrc: "https://images.unsplash.com/photo-1758519292135-2af0ad50f552?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5raW5nJTIwdGVjaG5vbG9neSUyMGZpbnRlY2glMjBkaWdpdGFsfGVufDF8fHx8MTc3NTgwMTE0OXww&ixlib=rb-4.1.0&q=80&w=1080",
    lightSrc: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5JTIwYnJpZ2h0fGVufDB8fHx8MTczNDQ1MzYwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    label: "Fintech Innovation",
    tag: "Banking Tech",
  },
  {
    darkSrc: "https://images.unsplash.com/photo-1654625982570-2aa8080dd679?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5raW5nJTIwc29mdHdhcmUlMjBkZXZlbG9wZXJzJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3NTgwMTE1M3ww&ixlib=rb-4.1.0&q=80&w=1080",
    lightSrc: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwd29ya2luZyUyMG9mZmljZSUyMGJyaWdodxlbnwwfHx8fDE3MzQ0NTM2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    label: "Banking Development",
    tag: "T24 Solutions",
  },
  {
    darkSrc: "https://images.unsplash.com/photo-1632835221568-8f6e715f7c54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYW5rJTIwZGlnaXRhbCUyMHRyYW5zZm9ybWF0aW9uJTIwdGVhbXxlbnwxfHx8fDE3NzU4MDExNTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    lightSrc: "https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwbWVldGluZyUyMGJyaWdodxlbnwwfHx8fDE3MzQ0NTM2MDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    label: "Digital Transformation",
    tag: "Consulting",
  },
  {
    darkSrc: "https://images.unsplash.com/photo-1762163516269-3c143e04175c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5JTIwc2VydmVyJTIwZGF0YSUyMGNlbnRlcnxlbnwxfHx8fDE3NzU4MDExNTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    lightSrc: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjByb29tJTIwYnJpZ2h0fGVufDB8fHx8MTczNDQ1MzYwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    label: "Secure Infrastructure",
    tag: "Data & Server",
  },
];

const services = [
  {
    icon: Code2, title: "Temenos Transact Development & Support", color: "from-[#e91e8c] to-[#c2185b]",
    desc: "End-to-end Temenos Transact development, customisation, and ongoing 24×7 production support. We deliver core banking implementations, module customisation (TAFJ, TAFC, AA), version upgrades, performance tuning, and regulatory patch management.",
  },
  {
    icon: BarChart3, title: "Temenos Transact Services", color: "from-[#7c3aed] to-[#5b21b6]",
    desc: "Specialized Temenos Transact lifecycle services including feasibility studies, installation, configuration, functional testing, UAT support, data migration design and execution, and continuous improvement reviews.",
  },
  {
    icon: Cloud, title: "Integration & Custom Solutions", color: "from-[#10b981] to-[#0ea5e9]",
    desc: "Robust integration layers and bespoke solutions for interconnected banking systems. We specialize in core banking API integration (REST, SOAP), SWIFT connectivity, ERP/CRM integration, and legacy system modernisation.",
  },
  {
    icon: ShieldCheck, title: "Security", color: "from-[#10b981] to-[#7c3aed]",
    desc: "Comprehensive security assessments and compliance audits for financial systems. Our services include compliance reviews, application security code reviews, and security incident response planning.",
  },
];

const missions = [
  { num: "01", title: "Be the Preferred Temenos Transact Service Provider", desc: "Become the go-to specialist for Temenos Transact implementation and support, delivering excellence across every banking engagement." },
  { num: "02", title: "Innovate Banking Technology", desc: "Deliver groundbreaking fintech solutions that transform how banks operate and serve their customers." },
  { num: "03", title: "Build Knowledge Excellence", desc: "Foster a culture of continuous learning and create a comprehensive knowledge warehouse for banking technology." },
];

const stats = [
  { val: "500+", label: "Years Combined Experience", icon: Star },
  { val: "100+", label: "Projects Delivered", icon: CheckCircle },
  { val: "20+", label: "Countries Served", icon: Globe },
  { val: "75+", label: "Working Professionals", icon: Users },
];

// Sliding hero text
const heroSlides = [
  { highlight: "Temenos Transact", sub: "Solutions Specialists" },
  { highlight: "Solutions Excellence", sub: "Upgrade, Development, Performance Optimization" },
  { highlight: "DB conversion and Data Migrations", sub: "" },
  { highlight: "TTF Managed Services", sub: "" },
];

export function Home() {
  const [slideIndex, setSlideIndex] = useState(0);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 600], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0]);
  const { isDark } = useTheme();

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((i) => (i + 1) % heroSlides.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative">
      {/* ===== HERO ===== */}
      <section ref={heroRef} className="relative flex items-center overflow-hidden">
        {/* Background */}
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <div className={`absolute inset-0 ${isDark ? "bg-gradient-to-b from-[#050b1f] via-[#0a0f2e] to-[#050b1f]" : "bg-gradient-to-b from-[#e4eaff] via-[#f0f3ff] to-[#f4f7ff]"}`} />
        </motion.div>

        {/* Blobs */}
        <GlowOrb className="w-[700px] h-[700px] bg-[#e91e8c] -top-40 -left-40 animate-[pulse_6s_ease-in-out_infinite]" style={{ opacity: 0.25 }} />
        <GlowOrb className="w-[600px] h-[600px] bg-[#7c3aed] -bottom-20 -right-20 animate-[pulse_8s_ease-in-out_infinite_2s]" style={{ opacity: 0.2 }} />

        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.06]" style={{
          backgroundImage: isDark
            ? "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)"
            : "linear-gradient(rgba(13,18,64,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(13,18,64,0.12) 1px, transparent 1px)",
          backgroundSize: "60px 60px"
        }} />

        <motion.div style={{ opacity: heroOpacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-8 w-full">
          <div className="flex flex-col items-center">
            {/* Hero text — full width centered */}
            <div className="w-full max-w-4xl text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#e91e8c]/10 border border-[#e91e8c]/30 text-[#e91e8c] text-sm font-medium mb-8"
              >
                <Zap className="w-4 h-4" />
                Leading Temenos Transact Service Provider
              </motion.div>

              <div className="overflow-hidden mb-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slideIndex}
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -60, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.4, 0.25, 1] }}
                  >
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
                      <span className="bg-gradient-to-r from-[#e91e8c] via-[#c471ed] to-[#7c3aed] bg-clip-text text-transparent">
                        {heroSlides[slideIndex].highlight}
                      </span>
                      <br />
                      <span className="text-white">{heroSlides[slideIndex].sub}</span>
                    </h1>
                  </motion.div>
                </AnimatePresence>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed mb-10"
              >
                TTF Technologies offers a wide range of Transact banking Services – Proven Expertise & Outcome in Upgrade, Module Implementation, Data Conversion & DB Migration, Archiving, Performance Optimisation besides proven excellence in Change the Bank and Run the Bank.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-center gap-4 justify-center"
              >
                <Link
                  to="/contact"
                  className="group px-8 py-4 rounded-2xl bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] text-white font-semibold text-base shadow-xl hover:shadow-[#e91e8c]/30 hover:scale-105 transition-all duration-300 flex items-center gap-2"
                >
                  Contact Us
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  to="/about"
                  className="px-8 py-4 rounded-2xl border border-white/20 text-white font-semibold text-base hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                >
                  Learn More
                </Link>
              </motion.div>

              {/* Slide dots */}
              <div className="flex items-center gap-2 mt-10 justify-center">
                {heroSlides.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSlideIndex(i)}
                    className={`h-1 rounded-full transition-all duration-300 ${i === slideIndex ? "w-8 bg-[#e91e8c]" : "w-2 bg-white/30"}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Stats bar — removed */}
        </motion.div>

        {/* Scroll indicator — removed */}
      </section>

      {/* ===== SERVICES ===== */}
      <section className="relative py-28 px-4 overflow-hidden">
        <GlowOrb className="w-[500px] h-[500px] bg-[#7c3aed] top-0 right-0" />

        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">What We Do</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Services We <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Offer</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">We cover the complete technology spectrum in Temenos Transact for modern banking.</p>
          </AnimatedSection>

          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" stagger={0.1}>
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                variants={fadeUpVariant}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`relative group p-8 rounded-3xl border transition-all duration-300 overflow-hidden ${
                  s.featured
                    ? "border-[#e91e8c]/50 bg-gradient-to-br from-[#e91e8c]/10 via-[#7c3aed]/10 to-transparent shadow-[0_0_40px_rgba(233,30,140,0.15)] col-span-1 sm:col-span-2 lg:col-span-1"
                    : "border-white/10 bg-white/5 hover:border-white/20"
                }`}
              >
                {s.featured && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] text-white text-xs font-semibold">
                    Featured
                  </div>
                )}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                  <s.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-white font-bold text-xl mb-3">{s.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ===== MISSION ===== */}
      <section className="relative py-28 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0f2e]/50 to-transparent" />
        <GlowOrb className="w-[600px] h-[600px] bg-[#e91e8c] bottom-0 left-0" />

        <div className="relative max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Our Purpose</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              TTF <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Mission</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {missions.map((m, i) => (
              <AnimatedSection key={m.num} delay={i * 0.15} className="relative">
                <div className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#e91e8c]/30 hover:bg-white/8 transition-all duration-400 h-full overflow-hidden">
                  <div className="absolute -top-4 -right-4 text-8xl font-black text-white/5 group-hover:text-white/8 transition-colors duration-300 select-none">
                    {m.num}
                  </div>
                  <div className="w-1 h-12 bg-gradient-to-b from-[#e91e8c] to-[#7c3aed] rounded-full mb-6" />
                  <h3 className="text-white font-bold text-xl mb-4">{m.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== JOURNEY ===== */}
      <section className="relative py-28 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <AnimatedSection direction="left" className="flex-1">
              <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Our Story</span>
              <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
                Our Journey <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">So Far</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-6">
                Founded in 2015, TTF Technologies has grown from a specialized Temenos Transact consultancy into a full-service banking technology powerhouse. With over 500+ years of combined banking expertise, we've delivered transformative solutions globally.
              </p>
              <p className="text-white/60 leading-relaxed mb-8">
                Our team of seasoned professionals brings together deep domain knowledge and cutting-edge technical skills to solve the most complex banking technology challenges.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[#e91e8c] font-semibold hover:gap-4 transition-all duration-300 group"
              >
                Explore Our Story <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </AnimatedSection>

            <AnimatedSection direction="right" className="flex-1 grid grid-cols-2 gap-4">
              {stats.map(({ val, label, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  whileHover={{ scale: 1.04, y: -4 }}
                  className={`p-6 rounded-3xl border relative overflow-hidden group ${
                    i % 2 === 0
                      ? "bg-gradient-to-br from-[#e91e8c]/25 to-[#7c3aed]/10 border-[#e91e8c]/40"
                      : "bg-gradient-to-br from-[#7c3aed]/25 to-[#e91e8c]/10 border-[#7c3aed]/40"
                  }`}
                  style={{ boxShadow: i % 2 === 0 ? "0 0 30px rgba(233,30,140,0.15)" : "0 0 30px rgba(124,58,237,0.15)" }}
                >
                  {/* Glow spot */}
                  <div className={`absolute -top-4 -right-4 w-20 h-20 rounded-full blur-2xl ${i % 2 === 0 ? "bg-[#e91e8c]/40" : "bg-[#7c3aed]/40"}`} />
                  <Icon className={`w-9 h-9 mb-4 relative z-10 ${i % 2 === 0 ? "text-[#e91e8c]" : "text-[#a78bfa]"}`} />
                  <div className="text-white font-black text-4xl mb-1 relative z-10">{val}</div>
                  <div className="text-white/80 text-sm font-medium relative z-10">{label}</div>
                </motion.div>
              ))}
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative py-28 px-4 overflow-hidden">
        <GlowOrb className="w-[800px] h-[400px] bg-[#e91e8c] top-0 left-1/2 -translate-x-1/2" />
        <div className="relative max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl sm:text-6xl font-black text-white mb-6">
              Ready to Transform Your
              <span className="bg-gradient-to-r from-[#e91e8c] via-[#c471ed] to-[#7c3aed] bg-clip-text text-transparent"> Banking Tech?</span>
            </h2>
            <p className="text-white/60 text-lg mb-6 max-w-2xl mx-auto">
              Join 100+ successful banking institutions that trust TTF Technologies to power their digital future.
            </p>
            <p className="text-white/40 text-sm mb-10">
              📍 NSIC Software Technology Business Park, Guindy, Chennai – 600032 &nbsp;|&nbsp; 📞 +91 44 2225 2051 &nbsp;|&nbsp; ✉ info@ttftechnologies.com
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link
                to="/contact"
                className="group px-10 py-4 rounded-2xl bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] text-white font-semibold text-base shadow-2xl hover:shadow-[#e91e8c]/40 hover:scale-105 transition-all duration-300 flex items-center gap-2"
              >
                Get in Touch <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/solutions"
                className="px-10 py-4 rounded-2xl border border-white/20 text-white font-semibold text-base hover:bg-white/10 hover:border-white/40 transition-all duration-300"
              >
                Explore Solutions
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Zap, BarChart2, Code2, Database, Globe, Layers, Cloud, ShieldCheck, Cpu, GitMerge, Eye, CheckCircle } from "lucide-react";
import { AnimatedSection, StaggerChildren, fadeUpVariant, GlowOrb } from "../components/AnimatedSection";
import { useTheme } from "../context/ThemeContext";
import productImg from "../../imports/29f44328-0fdc-4dcd-b554-7c0ad319da69.jpg";

interface Product {
  icon: React.ElementType;
  title: string;
  desc: string;
  tag: string;
  color: string;
}

const products: Product[] = [
  {
    icon: BarChart2,
    title: "TPS-TGL",
    desc: "Assist for GL Control - Tool based packaged solution to assist in resolution of GL mismatches",
    tag: "Finance",
    color: "from-[#e91e8c] to-[#c2185b]",
  },
  {
    icon: Eye,
    title: "TPS-TAUDIT",
    desc: "TRANSACT TARGET for Auditors - Tool based packaged solution for Transaction Audit",
    tag: "Audit",
    color: "from-[#7c3aed] to-[#5b21b6]",
  },
  {
    icon: Zap,
    title: "TPS-TPES",
    desc: "Performance Enhancer - Tool based packaged solution for Health Assessment & Performance enhancement",
    tag: "Performance",
    color: "from-[#0ea5e9] to-[#0284c7]",
  },
  {
    icon: Layers,
    title: "TPSPS",
    desc: "Pricing Schema - Tool based Parameterized all-in-one packaged solution for Pricing",
    tag: "Pricing",
    color: "from-[#10b981] to-[#059669]",
  },
  {
    icon: Database,
    title: "TPS-ARCEX",
    desc: "TPS Arcex enables review of Tables with Large DB size and provides with the solution to optimise the size of the Tables to make the Live DB Lighter",
    tag: "Database",
    color: "from-[#ef4444] to-[#dc2626]",
  },
  {
    icon: Code2,
    title: "TPStSH-TAFJ Assist",
    desc: "Perform TAFC Query in TAFJ",
    tag: "DevTools",
    color: "from-[#f59e0b] to-[#d97706]",
  },
];

const techStack = [
  { icon: Cpu,         name: "Temenos Transact",          category: "Core Platform",  color: "from-[#E31E24] to-[#c2185b]" },
  { icon: Code2,       name: "InfoBasic + Java",           category: "Coding",         color: "from-[#e91e8c] to-[#7c3aed]" },
  { icon: Layers,      name: "TAFJ / TAFC / TPH",          category: "Frameworks",     color: "from-[#7c3aed] to-[#5b21b6]" },
  { icon: Database,    name: "Oracle, MS SQL & PostgreSQL", category: "Database",       color: "from-[#f59e0b] to-[#d97706]" },
  { icon: GitMerge,    name: "APIs · XML · Web Services",  category: "Integration",    color: "from-[#0ea5e9] to-[#0284c7]" },
  { icon: ShieldCheck, name: "Banking-Grade Security",     category: "Security",       color: "from-[#ef4444] to-[#dc2626]" },
];

export function Products() {
  const { isDark } = useTheme();

  /* ── theme tokens ─────────────────────────────────────────────── */
  const cardBg      = isDark ? "bg-white/5 border-white/10 hover:border-white/20" : "bg-black/[0.03] border-black/10 hover:border-[#e91e8c]/30";
  const cardText    = isDark ? "text-white" : "text-[#0d1240]";
  const cardMuted   = isDark ? "text-white/50" : "text-[#0d1240]/55";
  const tagBg       = isDark ? "bg-white/5 border-white/10 text-white/40" : "bg-black/[0.04] border-black/10 text-[#0d1240]/45";
  const sectionBg   = isDark ? "" : "bg-[#f4f7ff]";
  const infoBg      = isDark ? "bg-white/5 border-white/10" : "bg-black/[0.03] border-black/10";
  const heading     = isDark ? "text-white" : "text-[#0d1240]";

  return (
    <div className="relative">

      {/* ═════ BANNER ═════ */}
      <section className="relative min-h-[50vh] flex items-end pb-20 pt-36 px-4 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${isDark ? "from-[#0a0f2e] via-[#050b1f] to-[#1a0533]" : "from-[#e4eaff] via-[#f0f3ff] to-[#ebe5ff]"}`} />
        <GlowOrb className="w-[600px] h-[400px] bg-[#7c3aed] top-0 right-0" />
        <GlowOrb className="w-[400px] h-[400px] bg-[#e91e8c] bottom-0 left-0" />

        <div className="relative max-w-7xl mx-auto w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className={`flex items-center gap-2 text-sm mb-4 ${isDark ? "text-white/40" : "text-[#0d1240]/45"}`}>
              <Link to="/" className={`hover:text-[#e91e8c] transition-colors`}>Home</Link>
              <span>/</span>
              <span className="text-[#e91e8c]">Products</span>
            </div>
            <h1 className={`text-5xl sm:text-7xl font-black mb-4 ${heading}`}>
              Our <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Products</span>
            </h1>
            <p className={`text-lg max-w-2xl ${isDark ? "text-white/50" : "text-[#0d1240]/57"}`}>
              Innovative banking solutions engineered for the modern financial landscape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ═════ WHAT WE DO ═════ */}
      <section className={`relative py-24 px-4 overflow-hidden ${sectionBg}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <AnimatedSection direction="right" className="flex-1 order-2 lg:order-1">
              <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Our Products</span>
              <h2 className={`text-4xl font-black mb-6 ${heading}`}>
                Innovative <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Banking Solutions</span>
              </h2>
              <p className={`leading-relaxed mb-6 ${cardMuted}`}>
                Our product suite is purpose-built for Temenos Transact banking environments, addressing the specific challenges that financial institutions face in their day-to-day operations and digital transformation journeys.
              </p>
              <p className={`leading-relaxed mb-8 ${cardMuted}`}>
                Each product represents years of banking domain expertise combined with cutting-edge technology, ensuring seamless integration with existing systems while delivering measurable performance improvements.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className={`p-5 rounded-2xl border ${infoBg}`}>
                  <Eye className="w-6 h-6 text-[#e91e8c] mb-3" />
                  <h4 className={`font-bold mb-2 ${cardText}`}>Our Vision</h4>
                  <p className={`text-sm ${cardMuted}`}>To be the Most Trusted Temenos Transact Service Provider.</p>
                </div>
                <div className={`p-5 rounded-2xl border ${infoBg}`}>
                  <CheckCircle className="w-6 h-6 text-[#7c3aed] mb-3" />
                  <h4 className={`font-bold mb-2 ${cardText}`}>Our Goal</h4>
                  <p className={`text-sm ${cardMuted}`}>Deliver solutions that measurably improve banking performance, compliance, and customer experience.</p>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="left" className="flex-1 order-1 lg:order-2">
              <div className="relative rounded-3xl overflow-hidden">
                <img src={productImg} alt="TTF Products" className="w-full h-[500px] object-cover" />
                <div className={`absolute inset-0 bg-gradient-to-t ${isDark ? "from-[#050b1f]/60" : "from-white/60"} to-transparent`} />
                <div className="absolute bottom-6 left-6 right-6 flex gap-4">
                  <div className={`flex-1 ${isDark ? "bg-white/10" : "bg-black/10"} backdrop-blur-md rounded-2xl p-4 border ${isDark ? "border-white/20" : "border-black/20"}`}>
                    <div className={`font-black text-2xl ${isDark ? "text-white" : "text-[#0d1240]"}`}>100+</div>
                    <div className={`text-sm ${isDark ? "text-white/70" : "text-[#0d1240]/70"}`}>Products Delivered</div>
                  </div>
                  <div className={`flex-1 ${isDark ? "bg-white/10" : "bg-black/10"} backdrop-blur-md rounded-2xl p-4 border ${isDark ? "border-white/20" : "border-black/20"}`}>
                    <div className={`font-black text-2xl ${isDark ? "text-white" : "text-[#0d1240]"}`}>20+</div>
                    <div className={`text-sm ${isDark ? "text-white/70" : "text-[#0d1240]/70"}`}>Countries</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ═════ PRODUCTS GRID ═════ */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[500px] h-[500px] bg-[#e91e8c] top-0 right-0" />
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Product Suite</span>
            <h2 className={`text-4xl sm:text-5xl font-black mb-4 ${heading}`}>
              Built for <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Banking</span>
            </h2>
            <p className={`max-w-xl mx-auto ${cardMuted}`}>
              Six specialised products designed to enhance every aspect of Temenos Transact banking operations.
            </p>
          </AnimatedSection>

          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <motion.div
                key={p.title}
                variants={fadeUpVariant}
                whileHover={{ y: -8, scale: 1.01 }}
                className={`group relative p-8 rounded-3xl border transition-all duration-300 overflow-hidden flex flex-col ${cardBg}`}
              >
                {/* Hover accent bar */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#e91e8c] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-start justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow-lg`}>
                    <p.icon className="w-6 h-6 text-white" />
                  </div>
                  <span className={`px-3 py-1 rounded-full border text-xs ${tagBg}`}>{p.tag}</span>
                </div>

                <h3 className={`font-bold text-xl mb-3 ${cardText}`}>{p.title}</h3>
                <p className={`text-sm leading-relaxed ${cardMuted}`}>{p.desc}</p>
              </motion.div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ═════ TECH STACK ═════ */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[500px] h-[500px] bg-[#7c3aed] bottom-0 left-0" />
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Technology</span>
            <h2 className={`text-4xl sm:text-5xl font-black mb-4 ${heading}`}>
              We Work Across <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Technology Stacks</span>
            </h2>
            <p className={`max-w-xl mx-auto ${cardMuted}`}>Best-in-class technologies powering every TTF product and solution.</p>
          </AnimatedSection>

          <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {techStack.map((t, i) => (
              <motion.div
                key={t.name}
                variants={fadeUpVariant}
                whileHover={{ scale: 1.04, y: -6 }}
                className={`group relative p-6 rounded-2xl border transition-all duration-300 overflow-hidden ${i === 6 ? "sm:col-span-2 lg:col-span-2" : ""} ${cardBg}`}
              >
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br ${t.color}`} />
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <t.icon className="w-5 h-5 text-white" />
                </div>
                <div className={`text-xs font-semibold tracking-widest uppercase mb-1 ${isDark ? "text-white/40" : "text-[#0d1240]/45"}`}>{t.category}</div>
                <div className={`font-bold text-base leading-snug ${cardText}`}>{t.name}</div>
                <div className={`absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full bg-gradient-to-r ${t.color} transition-all duration-500`} />
              </motion.div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ═════ CTA ═════ */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[700px] h-[400px] bg-[#e91e8c] top-0 left-1/2 -translate-x-1/2" />
        <div className="relative max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <h2 className={`text-4xl sm:text-5xl font-black mb-6 ${heading}`}>
              Ready to <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Explore</span> Our Products?
            </h2>
            <p className={`mb-10 ${cardMuted}`}>Discover how our product suite can transform your banking technology stack.</p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] text-white font-semibold shadow-2xl hover:shadow-[#e91e8c]/40 hover:scale-105 transition-all duration-300 group"
            >
              Get in Touch <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <p className={`text-sm mt-6 ${isDark ? "text-white/30" : "text-[#0d1240]/40"}`}>
              📍 NSIC Software Technology Business Park, Guindy, Chennai – 600032 &nbsp;|&nbsp; 📞 +91 44 2225 2051 &nbsp;|&nbsp; ✉ info@ttftechnologies.com
            </p>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
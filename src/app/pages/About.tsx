import { Link } from "react-router";
import { motion } from "motion/react";
import { ArrowRight, Award, Target, Lightbulb, TrendingUp, MapPin, Users, Mail, Phone, CheckCircle } from "lucide-react";
import { AnimatedSection, StaggerChildren, fadeUpVariant, GlowOrb } from "../components/AnimatedSection";
import aboutImg from "../../imports/29f44328-0fdc-4dcd-b554-7c0ad319da69.jpg";
import { useTheme } from "../context/ThemeContext";

const credentials = [
  { title: "Temenos Transact implementation", icon: Award, desc: "Temenos Transact module implementation across major banking institutions worldwide." },
  { title: "Temenos Transact Development", icon: Target, desc: "Custom development, module customization, and bespoke solutions for banking platforms." },
  { title: "Temenos Transact Support", icon: Users, desc: "24/7 operational support, incident resolution, and production maintenance for banking systems." },
  { title: "Temenos Transact Upgrade", icon: TrendingUp, desc: "Seamless version upgrades with zero data loss." },
  { title: "Temenos Transact Training", icon: Lightbulb, desc: "Comprehensive training programs for banking teams." },
  { title: "IT/Temenos Transact Architecture", icon: Award, desc: "Enterprise architecture design and review." },
];

const milestones = [
  { year: "2015", event: "Founded in Chennai", desc: "TTF Technologies established in Chennai, India as a Temenos Transact specialist." },
  { year: "2017", event: "100+ Years Experience", desc: "Team combined banking expertise milestone reached." },
  { year: "2019", event: "Global Expansion", desc: "Extended services to international banking markets." },
  { year: "2021", event: "100+ Projects", desc: "Milestone of 100 successful banking projects." },
  { year: "2025", event: "Temenos Partner", desc: "TTF onboarded as an official partner with Temenos." },
];

export function About() {
  const { isDark } = useTheme();

  return (
    <div className="relative">
      {/* ===== HERO BANNER ===== */}
      <section className="relative min-h-[50vh] flex items-end pb-20 pt-36 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#050b1f] via-[#0a0f2e] to-[#050b1f]" />
        <GlowOrb className="w-[600px] h-[400px] bg-[#e91e8c] -top-20 left-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-2 text-white/40 text-sm mb-4">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#e91e8c]">About</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black text-white mb-4">
              About <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">TTF</span>
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">Global premier Temenos Transact banking technology specialists, driving Transact transformation since 2015.</p>
          </motion.div>
        </div>
      </section>

      {/* ===== ABOUT US ===== */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[500px] h-[500px] bg-[#7c3aed] top-0 right-0" />
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <AnimatedSection direction="left" className="flex-1">
              <div className="relative rounded-3xl overflow-hidden">
                <img src={aboutImg} alt="TTF Technologies" className="w-full h-[500px] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050b1f]/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 flex gap-4">
                  <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                    <div className="text-white font-black text-2xl">500+</div>
                    <div className="text-white/70 text-sm">Years Combined Experience</div>
                  </div>
                  <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                    <div className="text-white font-black text-2xl">2015</div>
                    <div className="text-white/70 text-sm">Founded in Chennai</div>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection direction="right" className="flex-1">
              <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Who We Are</span>
              <h2 className="text-4xl font-black text-white mb-6">
                Banking Technology <br />
                <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Specialists</span>
              </h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>TTF Technologies is a specialized Technology firm focused on providing Optimum Solutions to Banks engaged in Temenos Transact showcasing value for both Run the Bank & Change the Bank.</p>
                <p>Our team comprises seasoned professionals with rich backgrounds in banking, finance, and IT — bringing a unique blend of domain expertise and technical excellence that sets us apart.</p>
                <p>Since our establishment in 2015, we've built a solid customer base across global markets, delivering mission-critical solutions that power the banks of today and tomorrow.</p>
                <p>With over 500+ years of combined banking experience, our team has encountered and solved virtually every challenge that modern banking technology presents.</p>
              </div>

              {/* Contact Quick Info */}
              <div className="mt-6 p-5 rounded-2xl bg-white/5 border border-white/10 space-y-2">
                <div className="flex items-center gap-3 text-white/60 text-sm">
                  <MapPin className="w-4 h-4 text-[#e91e8c] flex-shrink-0" />
                  <span>Chennai, India</span>
                </div>
                <div className="flex items-center gap-3 text-white/60 text-sm">
                  <Phone className="w-4 h-4 text-[#e91e8c] flex-shrink-0" />
                  <a href="tel:+914422252051" className="hover:text-[#e91e8c] transition-colors">+91 44 2225 2051</a>
                </div>
                <div className="flex items-center gap-3 text-white/60 text-sm">
                  <Mail className="w-4 h-4 text-[#e91e8c] flex-shrink-0" />
                  <a href="mailto:info@ttftechnologies.com" className="hover:text-[#e91e8c] transition-colors">info@ttftechnologies.com</a>
                </div>
              </div>

              <Link to="/contact" className="inline-flex items-center gap-2 mt-8 text-[#e91e8c] font-semibold hover:gap-4 transition-all duration-300 group">
                Partner With Us <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== TEAM EXCELLENCE ===== */}
      <section className="relative py-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Our Strength</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Team <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Excellence</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">Deep Temenos expertise, global standards, and proven delivery excellence across all our resources.</p>
          </AnimatedSection>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Workforce Composition */}
            <motion.div
              variants={fadeUpVariant}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#e91e8c]/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e91e8c]/20 to-[#7c3aed]/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-[#e91e8c]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-2">Workforce Composition</h3>
                  <p className="text-white/60 text-sm leading-relaxed">A work force of 75+ resources with 80:20 ratio of Technical and Functional Consultants</p>
                </div>
              </div>
            </motion.div>

            {/* Temenos Experience */}
            <motion.div
              variants={fadeUpVariant}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#7c3aed]/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7c3aed]/20 to-[#e91e8c]/20 flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="w-6 h-6 text-[#7c3aed]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-2">Temenos Transact Expertise</h3>
                  <p className="text-white/60 text-sm leading-relaxed">Our Senior resources have had the experience of working with Temenos Transact CBS from old to latest releases.</p>
                </div>
              </div>
            </motion.div>

            {/* Best-fit Approach */}
            <motion.div
              variants={fadeUpVariant}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#e91e8c]/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e91e8c]/20 to-[#7c3aed]/20 flex items-center justify-center flex-shrink-0">
                  <Target className="w-6 h-6 text-[#e91e8c]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-2">Best-Fit Approach</h3>
                  <p className="text-white/60 text-sm leading-relaxed">The Best-fit approach for all our Services – drawn from the extensive experience gained by our Promoters who form the TTF Core Team</p>
                </div>
              </div>
            </motion.div>

            {/* Global Standards */}
            <motion.div
              variants={fadeUpVariant}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#7c3aed]/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7c3aed]/20 to-[#e91e8c]/20 flex items-center justify-center flex-shrink-0">
                  <Award className="w-6 h-6 text-[#7c3aed]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-2">Global Standards</h3>
                  <p className="text-white/60 text-sm leading-relaxed">All Services are driven by process that follows the Global Standards</p>
                </div>
              </div>
            </motion.div>

            {/* Domain Knowledge */}
            <motion.div
              variants={fadeUpVariant}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#e91e8c]/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e91e8c]/20 to-[#7c3aed]/20 flex items-center justify-center flex-shrink-0">
                  <Lightbulb className="w-6 h-6 text-[#e91e8c]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-2">International Experience</h3>
                  <p className="text-white/60 text-sm leading-relaxed">Extensive domain, product knowledge and Service Delivery experience gained from working for projects with International Banks</p>
                </div>
              </div>
            </motion.div>

            {/* Temenos Collaboration */}
            <motion.div
              variants={fadeUpVariant}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#7c3aed]/30 transition-all duration-300 flex flex-col h-full"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7c3aed]/20 to-[#e91e8c]/20 flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-[#7c3aed]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-bold text-lg mb-2">Temenos Collaboration</h3>
                  <p className="text-white/60 text-sm leading-relaxed">All our resources have had extensive experience of working on various Temenos Transact projects, many of which in collaboration with Temenos and have gained good knowledge of Temenos standards, processes and delivery systems.</p>
                </div>
              </div>
            </motion.div>
          </StaggerChildren>
        </div>
      </section>

      {/* ===== COMPREHENSIVE SERVICES ===== */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[600px] h-[500px] bg-[#e91e8c] top-0 right-0" />
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">TTF Offerings</span>
            <h2 className={`text-4xl sm:text-5xl font-black mb-4 ${isDark ? "text-white" : "text-[#0d1240]"}`}>
              Comprehensive <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Services</span>
            </h2>
            <p className={`max-w-2xl mx-auto ${isDark ? "text-white/50" : "text-[#0d1240]/60"}`}>
              A complete suite of Temenos Transact services covering the full lifecycle of banking technology transformation and support.
            </p>
          </AnimatedSection>

          <div className="max-w-5xl mx-auto">
            <AnimatedSection>
              <div className={`relative p-10 rounded-3xl border backdrop-blur-sm overflow-hidden ${
                isDark
                  ? "bg-gradient-to-br from-white/10 via-white/5 to-transparent border-white/20"
                  : "bg-gradient-to-br from-white/80 via-white/60 to-white/40 border-black/10"
              }`}>
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e91e8c] to-[#7c3aed]" />

                <h3 className={`font-black text-2xl mb-8 text-center ${isDark ? "text-white" : "text-[#0d1240]"}`}>Our Services</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {[
                    "Upgrade Services",
                    "Performance Optimisation",
                    "Data Archiving",
                    "Technical Architecture Review",
                    "Data Migration",
                    "Development for Change the Bank",
                    "Run the Bank (TTF Managed Services)",
                    "Implementation",
                    "SME providing Coverage across Transact"
                  ].map((service, idx) => (
                    <motion.div
                      key={service}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.05, duration: 0.4 }}
                      className={`group flex items-start gap-3 p-4 rounded-2xl border transition-all duration-300 ${
                        isDark
                          ? "bg-white/5 border-white/10 hover:border-[#e91e8c]/40 hover:bg-white/8"
                          : "bg-white/50 border-black/10 hover:border-[#e91e8c]/40 hover:bg-white/70"
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        isDark
                          ? "bg-[#e91e8c]/20 border border-[#e91e8c]/40"
                          : "bg-[#e91e8c]/15 border border-[#e91e8c]/30"
                      }`}>
                        <CheckCircle className="w-4 h-4 text-[#e91e8c]" strokeWidth={3} fill="none" />
                      </div>
                      <span className={`text-sm leading-snug ${isDark ? "text-white/80" : "text-[#0d1240]/90"}`}>{service}</span>
                    </motion.div>
                  ))}
                </div>

                <p className={`text-center text-sm leading-relaxed max-w-2xl mx-auto ${isDark ? "text-white/60" : "text-[#0d1240]/70"}`}>
                  Delivering end-to-end Temenos Transact expertise from implementation to ongoing managed services.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== JOURNEY TIMELINE ===== */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[500px] h-[500px] bg-[#7c3aed] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Timeline</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Our <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Journey</span>
            </h2>
          </AnimatedSection>

          {/* ── Horizontal timeline (desktop) ── */}
          <div className="hidden md:block relative">
            {/* Connecting line */}
            <div className="absolute top-[4.5rem] left-0 right-0 h-0.5 bg-gradient-to-r from-[#e91e8c] via-[#7c3aed] to-[#e91e8c]/30" />

            <div className="grid grid-cols-5 gap-4">
              {milestones.map((m, i) => (
                <AnimatedSection key={m.year} delay={i * 0.12} direction="up">
                  <div className="flex flex-col items-center text-center group">
                    {/* Year badge */}
                    <div className="mb-4 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] text-white font-black text-sm shadow-lg shadow-[#e91e8c]/30 group-hover:scale-110 transition-transform duration-300">
                      {m.year}
                    </div>

                    {/* Dot on the line */}
                    <div className="relative z-10 w-5 h-5 rounded-full bg-gradient-to-br from-[#e91e8c] to-[#7c3aed] shadow-[0_0_20px_rgba(233,30,140,0.6)] mb-6 group-hover:scale-125 transition-transform duration-300 ring-4 ring-[#050b1f]" />

                    {/* Card */}
                    <div className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 group-hover:border-[#e91e8c]/40 group-hover:bg-white/8 transition-all duration-300">
                      <div className="text-white font-bold text-sm mb-2 leading-snug">{m.event}</div>
                      <div className="text-white/50 text-xs leading-relaxed">{m.desc}</div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* ── Vertical timeline (mobile fallback) ── */}
          <div className="md:hidden relative pl-8">
            <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#e91e8c] via-[#7c3aed] to-transparent" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <AnimatedSection key={m.year} delay={i * 0.1} direction="left">
                  <div className="relative">
                    {/* Dot */}
                    <div className="absolute -left-[1.85rem] top-4 w-4 h-4 rounded-full bg-gradient-to-br from-[#e91e8c] to-[#7c3aed] shadow-[0_0_16px_rgba(233,30,140,0.5)] ring-4 ring-[#050b1f]" />
                    <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
                      <div className="text-[#e91e8c] font-black text-xl mb-1">{m.year}</div>
                      <div className="text-white font-bold mb-2">{m.event}</div>
                      <div className="text-white/50 text-sm">{m.desc}</div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== BANKS WE'VE SERVED ===== */}
      {/* ===== CTA ===== */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[700px] h-[400px] bg-[#e91e8c] top-0 left-1/2 -translate-x-1/2" />
        <div className="relative max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
              Partner with <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">TTF Technologies</span>
            </h2>
            <p className="text-white/60 mb-6 text-lg">
              Ready to transform your banking technology? Let's build something extraordinary together.
            </p>
            <p className="text-white/40 text-sm mb-10">
              📍 NSIC Software Technology Business Park, Guindy, Chennai – 600032 &nbsp;|&nbsp; 📞 +91 44 2225 2051 &nbsp;|&nbsp; ✉ info@ttftechnologies.com
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] text-white font-semibold text-base shadow-2xl hover:shadow-[#e91e8c]/40 hover:scale-105 transition-all duration-300 group">
              Get in Touch <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
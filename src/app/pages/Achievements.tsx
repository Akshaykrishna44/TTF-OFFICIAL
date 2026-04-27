import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Star, CheckCircle, Globe, Users, MapPin
} from "lucide-react";
import { AnimatedSection, StaggerChildren, fadeUpVariant, GlowOrb } from "../components/AnimatedSection";
import temenosLogoImg from "../../imports/image-19.png";
import galleryImg1 from "../../imports/0ad4cb54-91c2-4e24-829d-8adabea63ef5.jpg";
import galleryImg2 from "../../imports/ab917518-369a-40b8-8e14-4213ed498ad0.jpg";
import galleryImg3 from "../../imports/d3380715-5e9c-417a-8bb4-b1be12a48ce2.jpg";
import galleryImg4 from "../../imports/a5316c70-0f18-484c-a503-ecc190d3d85a.jpg";
import galleryImg5 from "../../imports/d7355a4b-ab89-484c-b65f-4444021b2937-1.jpg";

const keyStats = [
  { val: "500+", label: "Years Combined Experience", icon: Star, color: "from-[#e91e8c] to-[#c2185b]", glow: "#e91e8c" },
  { val: "100+", label: "Successful Projects", icon: CheckCircle, color: "from-[#7c3aed] to-[#5b21b6]", glow: "#7c3aed" },
  { val: "20+", label: "Countries Served", icon: Globe, color: "from-[#0ea5e9] to-[#0284c7]", glow: "#0ea5e9" },
  { val: "75+", label: "Working Professionals", icon: Users, color: "from-[#10b981] to-[#059669]", glow: "#10b981" },
];


export function Achievements() {
  return (
    <div className="relative">

      {/* ===== BANNER ===== */}
      <section className="relative min-h-[55vh] flex items-end pb-20 pt-36 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#050b1f] via-[#0d1033] to-[#1a0533]" />
        <GlowOrb className="w-[700px] h-[500px] bg-[#e91e8c] -top-20 -left-20 opacity-20" />
        <GlowOrb className="w-[500px] h-[500px] bg-[#7c3aed] top-0 right-0 opacity-20" />

        {/* Subtle particle dots */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "radial-gradient(rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "40px 40px"
        }} />

        <div className="relative max-w-7xl mx-auto w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-2 text-white/40 text-sm mb-4">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#e91e8c]">Achievements</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black text-white mb-4">
              Our <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Achievements</span>
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">
              A decade of excellence in Temenos Transact banking technology — go-lives, milestones, and global impact.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ===== KEY STATS ===== */}
      <section className="relative py-20 px-4 overflow-hidden">
        <GlowOrb className="w-[600px] h-[400px] bg-[#7c3aed] top-0 right-0" />
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-14">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">By The Numbers</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Impact That <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Speaks</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">Decade-long results built on niche expertise, precision delivery, and deep banking domain knowledge.</p>
          </AnimatedSection>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {keyStats.map(({ val, label, icon: Icon, color, glow }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.55 }}
                whileHover={{ scale: 1.05, y: -6 }}
                className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden text-center"
              >
                <div className="absolute -top-4 -right-4 w-24 h-24 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                  style={{ background: glow }} />
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center mx-auto mb-5 shadow-lg`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-white font-black text-4xl mb-1">{val}</div>
                <div className="text-white/60 text-sm leading-snug">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== GO-LIVE DEPLOYMENTS ===== */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[500px] h-[500px] bg-[#e91e8c] top-0 left-0" />
        <GlowOrb className="w-[400px] h-[400px] bg-[#7c3aed] bottom-0 right-0" />
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Nature of Client Portfolio / Engagements</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Live <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Deployments</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#e91e8c] to-[#7c3aed]" />
              <h3 className="text-white font-black text-xl mb-4">Excellence in Delivery:</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                TTF is the sole development vendor for multiple Clients across MEA - By showcasing exceptional understanding of Business requirement and design knowledge, TTF has earned the reputation as Developer of Choice in the region
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#7c3aed] to-[#0ea5e9]" />
              <h3 className="text-white font-black text-xl mb-4">Upgrades:</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Delivered 50+ Upgrades across releases till R25 from very old releases across MEA - The defining factor in the delivery is the seamless execution from Assessment to Go Live ensuring BAU from Day 1
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0ea5e9] to-[#10b981]" />
              <h3 className="text-white font-black text-xl mb-4">TTF Managed Services:</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                TTF is currently managing Transact with multiple clients across MEA - The defining factor has been the continuous Renewal showcasing the value that has been showcased to the clients
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#10b981] to-[#e91e8c]" />
              <h3 className="text-white font-black text-xl mb-4">Architecture & Performance Review:</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                TTF has executed multiple Architecture as well as Performance Review across clients in MEA showcasing significant value in debottlenecking production performance related challenges.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== GALLERY ===== */}
      <section className="relative py-24 px-4 overflow-hidden border-t border-white/10">
        <GlowOrb className="w-[500px] h-[500px] bg-[#7c3aed] top-0 right-0" />
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-16">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Our Work</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Gallery</span>
            </h2>
            <p className="text-white/50 max-w-xl mx-auto">
              Moments from our events and team outings
            </p>
          </AnimatedSection>

          <StaggerChildren className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              variants={fadeUpVariant}
              className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={galleryImg1}
                  alt="TTF Technologies Team"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={galleryImg2}
                  alt="TTF Technologies Project"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={galleryImg3}
                  alt="TTF Technologies Event"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={galleryImg4}
                  alt="TTF Technologies Team"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>

            <motion.div
              variants={fadeUpVariant}
              className="group relative rounded-3xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={galleryImg5}
                  alt="TTF Technologies Celebration"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          </StaggerChildren>
        </div>
      </section>

      {/* ===== TEMENOS PARTNERSHIP ===== */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[600px] h-[400px] bg-[#e91e8c] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-5xl mx-auto">
          <AnimatedSection className="text-center mb-12">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Strategic Partnership</span>
            <h2 className="text-4xl sm:text-5xl font-black text-white mb-4">
              Partnering with <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Temenos</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection>
            <div className="relative p-10 rounded-3xl bg-gradient-to-br from-[#e91e8c]/10 via-[#7c3aed]/5 to-transparent border border-[#e91e8c]/30 overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#e91e8c] to-[#7c3aed]" />

              {/* Temenos Logo */}
              <div className="flex items-center justify-center mb-8 px-8 py-6 rounded-2xl bg-white/95 mx-auto max-w-md">
                <img
                  src={temenosLogoImg}
                  alt="Temenos"
                  className="w-full max-w-[320px] h-auto object-contain"
                />
              </div>

              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#e91e8c]/10 border border-[#e91e8c]/30 text-[#e91e8c] text-sm font-semibold mb-4">
                  <CheckCircle className="w-4 h-4" />
                  Official Temenos Partner - 2025
                </div>
                <p className="text-white/70 text-lg leading-relaxed max-w-3xl mx-auto">
                  TTF Technologies proudly became an official partner with Temenos in 2025, marking a significant milestone in our journey as a leading Temenos Transact specialist. This partnership validates our deep expertise, proven delivery excellence, and commitment to banking technology innovation.
                </p>
              </div>

              <div className="mt-8 text-center">
                <a
                  href="https://www.temenos.com/partner/ttf-technologies/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-2xl bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] text-white font-semibold text-sm shadow-lg hover:scale-105 transition-all duration-300 group"
                >
                  View us on Temenos
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

    </div>
  );
}
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, ArrowRight, Building2 } from "lucide-react";
import { AnimatedSection, GlowOrb } from "../components/AnimatedSection";
import { Link } from "react-router";
import { useTheme } from "../context/ThemeContext";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "info@ttftechnologies.com",
    sub: "We reply within 24 hours",
    href: "mailto:info@ttftechnologies.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 44 2225 2051",
    sub: "Mon–Fri, 10:00 AM – 7:00 PM IST",
    href: "tel:+914422252051",
  },
  {
    icon: MapPin,
    label: "Registered Office",
    value: "Door No. 1B, Thiruttani Nagar, Palar Street",
    sub: "Zamin Pallavaram, Chennai, TN-600117, India",
  },
  {
    icon: Building2,
    label: "Development Center",
    value: "Module 303, 304 & 309, NSIC Software Technology Business Park",
    sub: "Sector B24, Guindy Industrial Estate, Ekkaduthangal, Chennai – 600032",
  },
];

const officeHours = [
  { day: "Monday – Friday", hours: "10:00 AM – 7:00 PM IST" },
  { day: "Saturday", hours: "Closed" },
  { day: "Sunday", hours: "Closed" },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const { isDark } = useTheme();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  const inputClass = (field: string) =>
    `w-full px-5 py-4 rounded-2xl border outline-none transition-all duration-300 text-sm ${
      isDark ? "bg-white/5 text-white placeholder-white/30" : "bg-black/5 text-[#0d1240] placeholder-[rgba(13,18,64,0.38)]"
    } ${
      focused === field
        ? "border-[#e91e8c]/60 shadow-[0_0_20px_rgba(233,30,140,0.1)]"
        : isDark ? "border-white/10 hover:border-white/20" : "border-black/10 hover:border-black/20"
    }`;

  return (
    <div className="relative">
      {/* ===== HERO ===== */}
      <section className="relative min-h-[50vh] flex items-end pb-20 pt-36 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#050b1f] via-[#0a1040] to-[#050b1f]" />
        <GlowOrb className="w-[600px] h-[600px] bg-[#e91e8c] top-0 left-1/2 -translate-x-1/2" />

        <div className="relative max-w-7xl mx-auto w-full">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <div className="flex items-center gap-2 text-white/40 text-sm mb-4">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-[#e91e8c]">Contact</span>
            </div>
            <h1 className="text-5xl sm:text-7xl font-black text-white mb-4">
              Get in <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Touch</span>
            </h1>
            <p className="text-white/50 text-lg max-w-2xl">Ready to transform your banking technology? Our experts are here to help you build the future.</p>
          </motion.div>
        </div>
      </section>

      {/* ===== CONTACT SECTION ===== */}
      <section className="relative py-24 px-4 overflow-hidden">
        <GlowOrb className="w-[500px] h-[500px] bg-[#7c3aed] top-0 right-0" />
        <GlowOrb className="w-[400px] h-[400px] bg-[#e91e8c] bottom-0 left-0" />

        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Form */}
            <AnimatedSection direction="left" className="flex-1">
              <div className="relative p-8 sm:p-10 rounded-3xl bg-white/5 border border-white/10 overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#e91e8c] to-[#7c3aed]" />

                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                        className="w-20 h-20 rounded-full bg-gradient-to-br from-[#e91e8c] to-[#7c3aed] flex items-center justify-center mb-6 shadow-2xl shadow-[#e91e8c]/30"
                      >
                        <CheckCircle className="w-10 h-10 text-white" />
                      </motion.div>
                      <h3 className="text-white font-black text-2xl mb-3">Message Sent!</h3>
                      <p className="text-white/60 mb-8">Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                      <button
                        onClick={() => { setSubmitted(false); setForm({ name: "", email: "", company: "", message: "" }); }}
                        className="px-6 py-3 rounded-xl border border-white/20 text-white/70 text-sm hover:bg-white/10 transition-all"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div>
                        <h2 className="text-white font-black text-2xl mb-2">Send a Message</h2>
                        <p className="text-white/50 text-sm">Fill out the form and we'll get back to you shortly.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                        <div>
                          <label className="block text-white/50 text-xs font-medium mb-2 uppercase tracking-wider">Full Name *</label>
                          <input
                            type="text"
                            required
                            placeholder="John Doe"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            onFocus={() => setFocused("name")}
                            onBlur={() => setFocused(null)}
                            className={inputClass("name")}
                          />
                        </div>
                        <div>
                          <label className="block text-white/50 text-xs font-medium mb-2 uppercase tracking-wider">Email *</label>
                          <input
                            type="email"
                            required
                            placeholder="john@bank.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            onFocus={() => setFocused("email")}
                            onBlur={() => setFocused(null)}
                            className={inputClass("email")}
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-white/50 text-xs font-medium mb-2 uppercase tracking-wider">Company</label>
                        <input
                          type="text"
                          placeholder="Your Bank or Organization"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          onFocus={() => setFocused("company")}
                          onBlur={() => setFocused(null)}
                          className={inputClass("company")}
                        />
                      </div>

                      <div>
                        <label className="block text-white/50 text-xs font-medium mb-2 uppercase tracking-wider">Message *</label>
                        <textarea
                          required
                          rows={5}
                          placeholder="Tell us about your project, challenges, or questions..."
                          value={form.message}
                          onChange={(e) => setForm({ ...form, message: e.target.value })}
                          onFocus={() => setFocused("message")}
                          onBlur={() => setFocused(null)}
                          className={`${inputClass("message")} resize-none`}
                        />
                      </div>

                      <motion.button
                        type="submit"
                        disabled={loading}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] text-white font-semibold shadow-xl hover:shadow-[#e91e8c]/30 transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70"
                      >
                        {loading ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                          </>
                        ) : (
                          <>
                            <Send className="w-5 h-5" />
                            Send Message
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>

            {/* Contact Info */}
            <AnimatedSection direction="right" className="flex-1 flex flex-col gap-6">
              <div>
                <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Contact Info</span>
                <h2 className="text-3xl font-black text-white mb-4">
                  Let's Build Something <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Extraordinary</span>
                </h2>
                <p className="text-white/60 text-sm leading-relaxed">
                  Whether you're exploring Temenos Transact implementation, need performance optimization, or seeking expert consulting, our team is ready to guide you to the right solution.
                </p>
              </div>

              <div className="space-y-4">
                {contactInfo.map(({ icon: Icon, label, value, sub, href }) => (
                  <motion.div
                    key={label}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-white/5 border border-white/10 hover:border-[#e91e8c]/30 hover:bg-white/8 transition-all duration-300 group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#e91e8c]/20 to-[#7c3aed]/20 flex items-center justify-center group-hover:from-[#e91e8c]/40 group-hover:to-[#7c3aed]/40 transition-all flex-shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-[#e91e8c]" />
                    </div>
                    <div>
                      <div className="text-white/40 text-xs uppercase tracking-wider mb-0.5">{label}</div>
                      {href ? (
                        <a href={href} className="text-white font-semibold text-sm hover:text-[#e91e8c] transition-colors">{value}</a>
                      ) : (
                        <div className="text-white font-semibold text-sm">{value}</div>
                      )}
                      <div className="text-white/40 text-xs mt-0.5">{sub}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Office Hours */}
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[#e91e8c]" />
                  <div className="text-white font-bold">Office Hours (IST)</div>
                </div>
                <div className="space-y-3">
                  {officeHours.map(({ day, hours }) => (
                    <div key={day} className="flex items-center justify-between">
                      <span className="text-white/50 text-sm">{day}</span>
                      <span className={`text-sm font-medium ${hours === "Closed" ? "text-red-400/70" : "text-[#e91e8c]"}`}>{hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ===== GOOGLE MAP ===== */}
      <section className="relative py-16 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="inline-block text-[#e91e8c] text-sm font-semibold tracking-widest uppercase mb-4">Find Us</span>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">
              Our <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Location</span>
            </h2>
            <p className="text-white/50 text-sm">NSIC Software Technology Business Park, Guindy, Chennai – 600032</p>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-black/40 group">
              {/* gradient top bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] z-10" />

              {/* Map iframe */}
              <iframe
                title="TTF Technologies Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.5194!2d80.2042911!3d13.0187355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52671a2fec961d:0xe197c3fc03ffa947!2sTTF+TECHNOLOGIES!5e0!3m2!1sen!2sin!4v1712700000000!5m2!1sen!2sin"
                width="100%"
                height="480"
                style={{
                  border: 0,
                  display: "block",
                  filter: isDark
                    ? "invert(90%) hue-rotate(180deg) saturate(0.8) brightness(0.85)"
                    : "none",
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Overlay card — bottom left */}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="relative py-24 px-4 overflow-hidden border-t border-white/10">
        <GlowOrb className="w-[700px] h-[300px] bg-[#7c3aed] top-0 left-1/2 -translate-x-1/2" />
        <div className="relative max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Prefer to Browse Our <span className="bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] bg-clip-text text-transparent">Solutions First?</span>
            </h2>
            <p className="text-white/50 mb-8">Explore our full range of banking technology products and services.</p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link to="/products" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border border-white/20 text-white text-sm font-semibold hover:bg-white/10 transition-all group">
                View Products <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/achievements" className="inline-flex items-center gap-2 px-8 py-3 rounded-xl border border-white/20 text-white text-sm font-semibold hover:bg-white/10 transition-all group">
                Explore Achievements <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
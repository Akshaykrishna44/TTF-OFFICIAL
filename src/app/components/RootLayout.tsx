import { useState, useEffect } from "react";
import { Outlet, Link, useLocation, NavLink } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ChevronRight, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import logoImg from "figma:asset/5462a6c86d4b7c365f2ac2a1050906bcf9f8f027.png";
import { useTheme } from "../context/ThemeContext";
import { ThemeToggle } from "./ThemeToggle";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/achievements", label: "Achievements" },
  { to: "/contact", label: "Contact" },
];

export function RootLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { isDark } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  /* ── Derived theme classes ── */
  const wrapperCls = isDark
    ? "min-h-screen bg-[#050b1f] text-white font-[Raleway,Inter,sans-serif] overflow-x-hidden"
    : "min-h-screen bg-[#f4f7ff] text-[#0d1240] font-[Raleway,Inter,sans-serif] overflow-x-hidden";

  const navScrolledCls = isDark
    ? "bg-[#050b1f]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_30px_rgba(233,30,140,0.1)]"
    : "bg-white/90 backdrop-blur-xl border-b border-black/10 shadow-[0_4px_24px_rgba(13,18,64,0.08)]";

  const navLinkBase = isDark
    ? "text-white/70 hover:text-white"
    : "text-[#0d1240]/65 hover:text-[#0d1240]";

  const mobileMenuCls = isDark
    ? "md:hidden border-t border-white/10 bg-[#050b1f]/95 backdrop-blur-xl overflow-hidden"
    : "md:hidden border-t border-black/10 bg-white/97 backdrop-blur-xl overflow-hidden";

  const mobileNavLinkInactive = isDark
    ? "text-white/70 hover:bg-white/10 hover:text-white"
    : "text-[#0d1240]/65 hover:bg-black/5 hover:text-[#0d1240]";

  const mobileToggleCls = isDark
    ? "md:hidden p-2 text-white rounded-lg hover:bg-white/10 transition-colors"
    : "md:hidden p-2 text-[#0d1240] rounded-lg hover:bg-black/5 transition-colors";

  const footerCls = isDark
    ? "relative bg-[#030812] border-t border-white/10 overflow-hidden"
    : "relative bg-[#e2e8ff] border-t border-black/10 overflow-hidden";

  const footerTextMuted = isDark ? "text-white/50" : "text-[#0d1240]/55";
  const footerHeading   = isDark ? "text-white"    : "text-[#0d1240]";
  const footerLink      = isDark
    ? "text-white/50 hover:text-[#e91e8c]"
    : "text-[#0d1240]/55 hover:text-[#e91e8c]";
  const footerIconBtn   = isDark
    ? "w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#e91e8c] hover:border-[#e91e8c]/50 hover:bg-[#e91e8c]/10 transition-all duration-300"
    : "w-9 h-9 rounded-lg bg-black/5 border border-black/10 flex items-center justify-center text-[#0d1240]/50 hover:text-[#e91e8c] hover:border-[#e91e8c]/50 hover:bg-[#e91e8c]/10 transition-all duration-300";
  const footerDivider = isDark ? "border-white/10" : "border-black/10";
  const footerCopyright = isDark ? "text-white/30" : "text-[#0d1240]/40";

  return (
    <div className={wrapperCls} style={{ transition: "background-color 0.35s ease, color 0.25s ease" }}>

      {/* ── Navbar ────────────────────────────────── */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? navScrolledCls : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-3 items-center h-20">

          {/* Logo — left */}
          <Link to="/" className="flex items-center group justify-self-start">
            <img src={logoImg} alt="TTF Technologies" className="h-12 w-auto object-contain" />
          </Link>

          {/* Desktop Nav — perfectly centred */}
          <nav className="hidden md:flex items-center justify-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg group ${
                    isActive ? "text-[#e91e8c]" : navLinkBase
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#e91e8c] to-[#7c3aed] rounded-full"
                        initial={false}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop right — theme toggle only */}
          <div className="hidden md:flex items-center justify-end">
            <ThemeToggle />
          </div>

          {/* Mobile: theme toggle + hamburger */}
          <div className="md:hidden col-span-2 flex items-center justify-end gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={mobileToggleCls}
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className={mobileMenuCls}
            >
              <nav className="px-4 py-4 flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      className={({ isActive }) =>
                        `block px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "bg-gradient-to-r from-[#e91e8c]/20 to-[#7c3aed]/20 text-[#e91e8c] border border-[#e91e8c]/30"
                            : mobileNavLinkInactive
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </motion.div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      {/* ── Page Content ──────────────────────────── */}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
        >
          <Outlet />
        </motion.main>
      </AnimatePresence>

      {/* ── Footer ────────────────────────────────── */}
      <footer className={footerCls}>
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse at 20% 50%, rgba(233,30,140,0.1) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(124,58,237,0.1) 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="mb-5">
                <img src={logoImg} alt="TTF Technologies" className="h-14 w-auto object-contain" />
              </div>
              <p className={`${footerTextMuted} text-sm leading-relaxed max-w-sm`}>
                TTF Technologies, provides services and solutions to the Banking and Financial Services Industry.
                TTF Technologies founders have more than 5 decades of experience in providing complete range of
                consulting services, solutions to Temenos clients using Temenos Transact and Temenos Transact IBS (Inclusive Banking Suite).
              </p>
              <div className="flex items-center gap-3 mt-6">
                <a
                  href="https://in.linkedin.com/company/ttf-technologies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerIconBtn}
                  aria-label="TTF Technologies on LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className={`${footerHeading} font-semibold mb-4 text-sm uppercase tracking-wider`}>
                Quick Links
              </h4>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className={`${footerLink} text-sm transition-colors duration-200 flex items-center gap-1 group`}
                    >
                      <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 -ml-3 group-hover:ml-0 transition-all duration-200" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className={`${footerHeading} font-semibold mb-4 text-sm uppercase tracking-wider`}>
                Contact
              </h4>
              <ul className="space-y-3">
                {[
                  { icon: Mail,  text: "info@ttftechnologies.com" },
                  { icon: Phone, text: "+91 44 2225 2051" },
                  { icon: MapPin, text: "Module 303, 304 & 309, NSIC Software Technology Business Park, Guindy, Chennai – 600032" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-start gap-2">
                    <Icon className="w-4 h-4 text-[#e91e8c] mt-0.5 flex-shrink-0" />
                    <span className={`${footerTextMuted} text-sm`}>{text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className={`mt-12 pt-6 border-t ${footerDivider} flex flex-col sm:flex-row items-center justify-between gap-4`}>
            <p className={`${footerCopyright} text-sm`}>© 2026 TTF Technologies. All rights reserved.</p>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className={`${footerCopyright} text-xs`}>All systems operational</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
import React from "react";
import { motion } from "motion/react";
import { MapPin, ExternalLink } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

// ── SVG component logos ────────────────────────────────────────────────────────
import AjmanLogo from "../../imports/AjmanLogo";
import BankMuscatLogoLogo from "../../imports/BankMuscatLogoLogo";
import LogoErsteBankLogo from "../../imports/LogoErsteBankLogo";
import Surface1 from "../../imports/Surface1";

// ── Raster image logos ─────────────────────────────────────────────────────────
import alSalamImg from "figma:asset/208ea4165f2668703a5a6a3cbca8ee66ed56113a.png";
import socremoImg from "figma:asset/c0c87e3b74f82ba2a5f65938aafff652cf4846be.png";
import temenosLogoImg from "../../imports/image.png";
import ndbBankImg from "../../imports/image-1.png";
import leshaBankImg from "../../imports/image-3.png";
import nedbankImg from "../../imports/image-4.png";
import cabsImg from "../../imports/image-5.png";
import oldMutualImg from "../../imports/image-6.png";
import fcbImg from "../../imports/image-7.png";
import eswatiniBankImg from "../../imports/image-8.png";
import cpocImg from "../../imports/image-9.png";
import nubImg from "../../imports/image-10.png";
import bnmbImg from "../../imports/image-11.png";
import nbfImg from "../../imports/image-12.png";
import primeBankImg from "../../imports/image-13.png";
import btmImg from "../../imports/image-14.png";
import fcbAltImg from "../../imports/image-15.png";
import tropicalBankImg from "../../imports/image-16.png";
import standardBankImg from "../../imports/image-17.png";
import ansaBankImg from "../../imports/image-18.png";
import temenosNewLogoImg from "../../imports/image-19.png";
import societeGeneraleImg from "../../imports/image-20.png";
import edbUaeImg from "../../imports/image-23.png";
import edbSudanImg from "../../imports/image-24.png";
import vistaBankImg from "../../imports/image-25.png";
import bankOfKigaliImg from "../../imports/image-26.png";

// ─── Types ────────────────────────────────────────────────────────────────────
type ImgBg = "white" | "dark" | "own";

interface SvgPad {
  top: number;    // % of Figma frame height that is blank above content
  bottom: number; // % below
}

interface BankEntry {
  name: string;
  abbr: string;
  country: string;
  accent: string;
  wordmark: [string, string];
  Logo: React.ComponentType | null;
  /** If the Figma export wraps the SVG in blank padding, these % values let us
   *  expand + offset the component so only the actual logo fills the box.    */
  svgPad: SvgPad | null;
  imgSrc: string | null;
  imgBg: ImgBg;
}

// ─── Bank data ─────────────────────────────────────────────────────────────────
export const clientBanks: BankEntry[] = [
  {
    name: "Bank Muscat",
    abbr: "BM",
    country: "Oman",
    accent: "#EE3F42",
    wordmark: ["Bank", "Muscat"],
    Logo: BankMuscatLogoLogo,
    svgPad: null,
    imgSrc: null,
    imgBg: "white",
  },
  {
    name: "Al Salam Bank",
    abbr: "AS",
    country: "Bahrain",
    accent: "#F47B20",
    wordmark: ["Al Salam", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: alSalamImg,
    imgBg: "dark",
  },
  {
    name: "Ajman Bank",
    abbr: "AJB",
    country: "UAE",
    accent: "#EA8E57",
    wordmark: ["Ajman", "Bank"],
    Logo: AjmanLogo,
    svgPad: null,
    imgSrc: null,
    imgBg: "white",
  },
  {
    name: "Socremo Bank",
    abbr: "SCB",
    country: "Mozambique",
    accent: "#1E90D5",
    wordmark: ["Socremo", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: socremoImg,
    imgBg: "own",
  },
  {
    name: "NDB Bank",
    abbr: "NDB",
    country: "Sri Lanka",
    accent: "#C8102E",
    wordmark: ["NDB", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: ndbBankImg,
    imgBg: "white",
  },
  {
    name: "Lesha Bank",
    abbr: "LB",
    country: "Qatar",
    accent: "#004B87",
    wordmark: ["Lesha", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: leshaBankImg,
    imgBg: "white",
  },
  {
    name: "Nedbank",
    abbr: "NED",
    country: "Mozambique",
    accent: "#007A3D",
    wordmark: ["Ned", "bank"],
    Logo: null,
    svgPad: null,
    imgSrc: nedbankImg,
    imgBg: "white",
  },
  {
    name: "CABS",
    abbr: "CABS",
    country: "Zimbabwe",
    accent: "#003DA5",
    wordmark: ["CABS", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: cabsImg,
    imgBg: "white",
  },
  {
    name: "Old Mutual",
    abbr: "OM",
    country: "South Africa",
    accent: "#8DC63F",
    wordmark: ["Old", "Mutual"],
    Logo: null,
    svgPad: null,
    imgSrc: oldMutualImg,
    imgBg: "white",
  },
  {
    name: "Farmer's Commercial Bank",
    abbr: "FCB",
    country: "Sudan",
    accent: "#7FA83D",
    wordmark: ["Farmer's", "Commercial Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: fcbImg,
    imgBg: "white",
  },
  {
    name: "Eswatini Bank",
    abbr: "EB",
    country: "Eswatini",
    accent: "#003B7A",
    wordmark: ["Eswatini", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: eswatiniBankImg,
    imgBg: "white",
  },
  {
    name: "Erste Bank",
    abbr: "ERSTE",
    country: "Serbia",
    accent: "#00497B",
    wordmark: ["Erste", "Bank"],
    Logo: LogoErsteBankLogo,
    svgPad: null,
    imgSrc: null,
    imgBg: "white",
  },
  {
    name: "Blue Nile Mashreq Bank",
    abbr: "BNMB",
    country: "Sudan",
    accent: "#2E5E9E",
    wordmark: ["BNMB", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: bnmbImg,
    imgBg: "white",
  },
  {
    name: "National Bank of Fujairah",
    abbr: "NBF",
    country: "UAE",
    accent: "#00A7E1",
    wordmark: ["NBF", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: nbfImg,
    imgBg: "white",
  },
  {
    name: "Prime Bank",
    abbr: "PB",
    country: "Bangladesh",
    accent: "#E31E24",
    wordmark: ["Prime", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: primeBankImg,
    imgBg: "white",
  },
  {
    name: "Banco Terra Mozambique",
    abbr: "BTM",
    country: "Mozambique",
    accent: "#004B87",
    wordmark: ["BTM", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: btmImg,
    imgBg: "white",
  },
  {
    name: "CPC",
    abbr: "CPC",
    country: "Mozambique",
    accent: "#C8007F",
    wordmark: ["CPC", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: cpocImg,
    imgBg: "white",
  },
  {
    name: "NUB Bank",
    abbr: "NUB",
    country: "Libya",
    accent: "#0091C8",
    wordmark: ["NUB", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: nubImg,
    imgBg: "white",
  },
  {
    name: "Tropical Bank",
    abbr: "TB",
    country: "Uganda",
    accent: "#E31E24",
    wordmark: ["Tropical", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: tropicalBankImg,
    imgBg: "white",
  },
  {
    name: "Standard Bank",
    abbr: "SB",
    country: "Angola & Mozambique",
    accent: "#0033A0",
    wordmark: ["Standard", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: standardBankImg,
    imgBg: "own",
  },
  {
    name: "ANSA Merchant Bank",
    abbr: "ANSA",
    country: "Trinidad & Tobago",
    accent: "#E31E24",
    wordmark: ["ANSA", "Merchant Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: ansaBankImg,
    imgBg: "white",
  },
  {
    name: "Vista Bank",
    abbr: "VB",
    country: "Mozambique",
    accent: "#004B87",
    wordmark: ["Vista", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: vistaBankImg,
    imgBg: "white",
  },
  {
    name: "Emirates Development Bank (UAE)",
    abbr: "EDB",
    country: "UAE",
    accent: "#004B87",
    wordmark: ["EDB", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: edbUaeImg,
    imgBg: "white",
  },
  {
    name: "Export Development Bank (Sudan)",
    abbr: "EDB",
    country: "Sudan",
    accent: "#004B87",
    wordmark: ["EDB", "Bank"],
    Logo: null,
    svgPad: null,
    imgSrc: edbSudanImg,
    imgBg: "white",
  },
  {
    name: "Bank of Kigali",
    abbr: "BOK",
    country: "Rwanda",
    accent: "#004B87",
    wordmark: ["Bank of", "Kigali"],
    Logo: null,
    svgPad: null,
    imgSrc: bankOfKigaliImg,
    imgBg: "white",
  },
];

// ─── SVG logo renderer ────────────────────────────────────────────────────────
/**
 * Renders a Figma-exported `relative size-full` SVG component inside a
 * white-background pill.
 *
 * When `svgPad` is supplied we expand the inner container so the *content*
 * portion fills the visible box exactly, cropping the blank Figma padding.
 *
 *   innerHeight  = 100% / contentFrac
 *   innerTop     = -padTop% / contentFrac
 *
 * where contentFrac = 1 - (padTop + padBottom) / 100
 */
function SvgLogoBox({
  Logo,
  pad,
  className = "",
}: {
  Logo: React.ComponentType;
  pad: SvgPad | null;
  className?: string;
}) {
  const hasPad = pad && (pad.top > 0 || pad.bottom > 0);

  let innerStyle: React.CSSProperties = {};
  if (hasPad && pad) {
    const contentFrac = 1 - (pad.top + pad.bottom) / 100;
    const heightPct   = (1 / contentFrac) * 100;          // e.g. 233.4 % for CIB
    const topPct      = -(pad.top / contentFrac);          // e.g. -66.7 %
    innerStyle = {
      position: "absolute",
      width: "100%",
      height: `${heightPct}%`,
      top: `${topPct}%`,
    };
  }

  return (
    <div className={`bg-white rounded-xl overflow-hidden relative ${className}`}>
      {hasPad ? (
        <div style={innerStyle}>
          <Logo />
        </div>
      ) : (
        <div className="relative w-full h-full">
          <Logo />
        </div>
      )}
    </div>
  );
}

// ─── Image logo renderer ──────────────────────────────────────────────────────
function ImgLogoBox({
  src,
  alt,
  bg,
  accent,
  className = "",
}: {
  src: string;
  alt: string;
  bg: ImgBg;
  accent: string;
  className?: string;
}) {
  if (bg === "dark") {
    return (
      <div
        className={`rounded-xl overflow-hidden flex items-center justify-center ${className}`}
        style={{ background: `${accent}20`, border: `1px solid ${accent}40` }}
      >
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain p-3"
        />
      </div>
    );
  }
  if (bg === "own") {
    return (
      <div className={`rounded-xl overflow-hidden ${className}`}>
        <img
          src={src}
          alt={alt}
          className="w-full h-full object-contain p-1"
        />
      </div>
    );
  }
  // white bg
  return (
    <div className={`bg-white rounded-xl overflow-hidden flex items-center justify-center ${className}`}>
      <img src={src} alt={alt} className="w-full h-full object-contain p-3" />
    </div>
  );
}

// ─── Unified logo dispatcher ──────────────────────────────────────────────────
function BankLogo({ bank, className = "" }: { bank: BankEntry; className?: string }) {
  if (bank.Logo) {
    return <SvgLogoBox Logo={bank.Logo} pad={bank.svgPad} className={className} />;
  }
  if (bank.imgSrc) {
    return (
      <ImgLogoBox
        src={bank.imgSrc}
        alt={bank.name}
        bg={bank.imgBg}
        accent={bank.accent}
        className={className}
      />
    );
  }
  // Initials fallback
  return (
    <div
      className={`rounded-2xl flex items-center justify-center ${className}`}
      style={{ background: `${bank.accent}22`, border: `1.5px solid ${bank.accent}55` }}
    >
      <span className="font-black tracking-tight text-sm" style={{ color: bank.accent }}>
        {bank.abbr}
      </span>
    </div>
  );
}

// ─── Grid variant (About page) ────────────────────────────────────────────────
function GridCard({ bank, index }: { bank: BankEntry; index: number }) {
  const { isDark } = useTheme();
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      whileHover={{ y: -6, scale: 1.03 }}
      className={`group relative flex flex-col items-center text-center p-6 rounded-2xl border transition-all duration-300 overflow-hidden ${
        isDark
          ? "bg-white/5 border-white/10 hover:border-white/20"
          : "bg-black/[0.03] border-black/10 hover:border-black/20"
      }`}
    >
      {/* Hover top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: bank.accent }}
      />

      {/* Logo — enlarged to 80px height */}
      <BankLogo bank={bank} className="w-full h-20 mb-4" />

      {/* Name */}
      <div className="leading-snug mb-1">
        <span className={`font-black text-sm ${isDark ? "text-white" : "text-[#0d1240]"}`}>{bank.wordmark[0]} </span>
        <span className="font-black text-sm" style={{ color: bank.accent }}>
          {bank.wordmark[1]}
        </span>
      </div>

      {/* Country */}
      <div className={`flex items-center gap-1 text-xs ${isDark ? "text-white/35" : "text-[#0d1240]/45"}`}>
        <MapPin className="w-2.5 h-2.5" />
        {bank.country}
      </div>
    </motion.div>
  );
}

// ─── Strip variant (Home page) ────────────────────────────────────────────────
function StripCard({ bank, index }: { bank: BankEntry; index: number }) {
  const { isDark } = useTheme();
  const hasVisual = !!(bank.Logo || bank.imgSrc);
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      whileHover={{ y: -5, scale: 1.05 }}
      className={`group relative flex items-center gap-4 px-6 py-5 rounded-2xl border transition-all duration-300 overflow-hidden cursor-default ${
        isDark
          ? "bg-white/5 border-white/10 hover:border-white/20"
          : "bg-black/[0.03] border-black/10 hover:border-black/20"
      }`}
    >
      {/* Left accent stripe */}
      <div
        className="absolute left-0 top-0 bottom-0 w-0.5 opacity-40 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: bank.accent }}
      />

      {/* Logo / initials - enlarged */}
      {hasVisual ? (
        <BankLogo bank={bank} className="flex-shrink-0 w-32 h-14" />
      ) : (
        <div
          className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: `${bank.accent}25`, border: `1.5px solid ${bank.accent}50` }}
        >
          <span className="font-black text-sm tracking-tight" style={{ color: bank.accent }}>
            {bank.abbr}
          </span>
        </div>
      )}

      {/* Name + country */}
      <div className="text-left">
        <div className={`font-bold text-base leading-snug whitespace-nowrap ${isDark ? "text-white" : "text-[#0d1240]"}`}>
          {bank.name}
        </div>
        <div className={`flex items-center gap-1 text-xs mt-1 ${isDark ? "text-white/35" : "text-[#0d1240]/45"}`}>
          <MapPin className="w-3 h-3" />
          {bank.country}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Temenos Partner Box ──────────────────────────────────────────────────────
function TemenosPartnerBox() {
  const { isDark } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`relative p-8 rounded-3xl border overflow-hidden ${
        isDark
          ? "bg-gradient-to-br from-[#e91e8c]/10 via-[#7c3aed]/10 to-transparent border-[#e91e8c]/30"
          : "bg-gradient-to-br from-[#e91e8c]/5 via-[#7c3aed]/5 to-transparent border-[#e91e8c]/20"
      }`}
      style={{ boxShadow: "0 0 40px rgba(233,30,140,0.15)" }}
    >
      {/* Glow orbs */}
      <div className="absolute -top-20 -right-20 w-60 h-60 rounded-full bg-[#e91e8c]/20 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-[#7c3aed]/20 blur-3xl pointer-events-none" />

      <div className="relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E31E24]/15 border border-[#E31E24]/30 text-[#E31E24] text-xs font-semibold mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-[#E31E24] animate-pulse" />
          Partner
        </div>

        {/* Logo */}
        <div className="flex items-center justify-center mb-6 px-8 py-6 rounded-2xl bg-white/95">
          <img
            src={temenosNewLogoImg}
            alt="Temenos"
            className="w-full max-w-[320px] h-auto object-contain"
          />
        </div>

        {/* Title */}
        <h3 className={`font-black text-2xl mb-3 ${isDark ? "text-white" : "text-[#0d1240]"}`}>
          Temenos Transact Specialist
        </h3>

        {/* Description - Please provide content from Temenos website */}
        <p className={`text-sm leading-relaxed mb-6 ${isDark ? "text-white/70" : "text-[#0d1240]/70"}`}>
          TTF Technologies is a Temenos partner specializing in Temenos Transact core banking solutions.
          With over 100+ years of combined expertise, we deliver end-to-end implementation, customization, upgrades, data migration,
          and 24×7 managed support for Temenos Transact and Temenos Transact IBS (Inclusive Banking Suite).
        </p>

        {/* View on Temenos button */}
        <a
          href="https://www.temenos.com/partner/ttf-technologies/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 mb-6 rounded-2xl bg-gradient-to-r from-[#E31E24] to-[#c2185b] text-white font-semibold text-sm hover:shadow-[0_0_30px_rgba(227,30,36,0.4)] hover:scale-105 transition-all duration-300"
        >
          View us on Temenos <ExternalLink className="w-4 h-4" />
        </a>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          {[
            { val: "500+", label: "Years Experience" },
            { val: "20+", label: "Countries" },
            { val: "75+", label: "Professionals" },
          ].map(({ val, label }) => (
            <div key={label} className={`text-center p-3 rounded-xl border ${
              isDark ? "bg-white/5 border-white/10" : "bg-white/50 border-black/10"
            }`}>
              <div className="font-black text-xl bg-gradient-to-r from-[#E31E24] to-[#7c3aed] bg-clip-text text-transparent">
                {val}
              </div>
              <div className={`text-[10px] mt-0.5 ${isDark ? "text-white/50" : "text-[#0d1240]/50"}`}>
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* Capabilities */}
        <div className="space-y-2">
          {[
            "Temenos Transact Implementation & Upgrades",
            "Core Banking Customization & Module Development",
            "Data Migration & DB Conversion Services",
            "24×7 Production Support & Managed Services",
            "Performance Optimization & Tuning",
            "Regulatory Compliance & Patch Management",
          ].map((item) => (
            <div key={item} className="flex items-start gap-2">
              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-br from-[#E31E24] to-[#7c3aed] flex-shrink-0" />
              <span className={`text-xs ${isDark ? "text-white/60" : "text-[#0d1240]/60"}`}>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Sliding Logo Strip ───────────────────────────────────────────────────────
function SlidingLogoStrip() {
  const { isDark } = useTheme();

  // Calculate total width for seamless animation
  const cardWidth = 280; // minWidth + gap
  const totalCards = clientBanks.length;
  const totalWidth = cardWidth * totalCards;

  return (
    <div className="relative overflow-hidden py-6">
      {/* Gradient masks on sides */}
      <div className={`absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none ${
        isDark
          ? "bg-gradient-to-r from-[#050b1f] to-transparent"
          : "bg-gradient-to-r from-[#f4f7ff] to-transparent"
      }`} />
      <div className={`absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none ${
        isDark
          ? "bg-gradient-to-l from-[#050b1f] to-transparent"
          : "bg-gradient-to-l from-[#f4f7ff] to-transparent"
      }`} />

      {/* Sliding track - seamless infinite loop (right to left) */}
      <motion.div
        animate={{ x: [0, -totalWidth] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: totalCards * 2.5,
            ease: "linear",
          },
        }}
        className="flex items-center gap-8"
      >
        {/* Triple duplicate for truly seamless loop */}
        {[...clientBanks, ...clientBanks, ...clientBanks].map((bank, i) => (
          <div
            key={`${bank.name}-${i}`}
            className={`flex-shrink-0 rounded-2xl border overflow-hidden ${
              isDark
                ? "bg-white/5 border-white/10"
                : "bg-white/50 border-black/10"
            }`}
            style={{ minWidth: "260px", width: "260px" }}
          >
            <div className="px-8 py-6">
              <div className="flex items-center justify-center h-20 mb-3">
                <BankLogo bank={bank} className="w-full h-full" />
              </div>
              <div className={`text-center text-sm font-semibold line-clamp-2 ${isDark ? "text-white/70" : "text-[#0d1240]/70"}`}>
                {bank.name}
              </div>
              <div className={`text-center text-xs flex items-center justify-center gap-1 mt-2 ${
                isDark ? "text-white/40" : "text-[#0d1240]/40"
              }`}>
                <MapPin className="w-3 h-3" />
                <span className="truncate">{bank.country}</span>
              </div>
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Public component ─────────────────────────────────────────────────────────
interface ClientBankGridProps {
  variant?: "strip" | "grid" | "sliding";
}

export function ClientBankGrid({ variant = "strip" }: ClientBankGridProps) {
  if (variant === "sliding") {
    return (
      <div className="space-y-8">
        {/* Temenos Partner Box */}
        <div className="max-w-2xl mx-auto">
          <TemenosPartnerBox />
        </div>

        {/* Banks We've Served heading */}
        <div className="text-center">
          <h3 className="text-white/30 text-sm font-medium tracking-widest uppercase">Banks We've Served</h3>
        </div>

        {/* Sliding logos */}
        <SlidingLogoStrip />
      </div>
    );
  }

  if (variant === "grid") {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {clientBanks.map((bank, i) => (
          <GridCard key={bank.name} bank={bank} index={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      {clientBanks.map((bank, i) => (
        <StripCard key={bank.name} bank={bank} index={i} />
      ))}
    </div>
  );
}
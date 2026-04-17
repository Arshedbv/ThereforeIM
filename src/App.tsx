/**
 * Therefore I'm — Holistic Cosmetology
 * Award-level UI inspired by luxury skincare brands.
 * Brand accent: #8DC63F (lime green from logo)
 * Palette: warm cream/off-white backgrounds, deep charcoal text, green accents.
 * WhatsApp booking CTA is the primary conversion driver throughout.
 */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Shield,
  Sparkles,
  Star,
  X,
  Leaf,
  Zap,
  Heart,
  Droplets,
  Sun,
} from "lucide-react";

// ─── Brand colors ────────────────────────────────────────────────────────────
const BRAND = "#8DC63F";       // Therefore I'm logo lime green
const BRAND_LIGHT = "#f0f9e0"; // very light tint for backgrounds

const WHATSAPP_NUMBER = "601112345678"; // replace with real number
const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

function waLink(msg: string) {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(msg)}`;
}

// ─── Utility ─────────────────────────────────────────────────────────────────
function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

// ─── Data ────────────────────────────────────────────────────────────────────
const navItems = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Results", href: "#results" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    id: 1,
    icon: Droplets,
    name: "HydraFacial",
    tagline: "Deep cleanse & hydration",
    desc: "A multi-step treatment that cleanses, extracts, and hydrates your skin using patented Vortex-Fusion technology for an instantly luminous complexion.",
    duration: "60 min",
    price: "From ₹ 350",
    highlight: true,
  },
  {
    id: 2,
    icon: Zap,
    name: "Laser Skin Resurfacing",
    tagline: "Resurface & renew",
    desc: "Precision fractional laser technology targets fine lines, acne scars, pigmentation, and uneven texture with minimal downtime.",
    duration: "45 min",
    price: "From ₹ 600",
    highlight: false,
  },
  {
    id: 3,
    icon: Sparkles,
    name: "Skin Brightening Peel",
    tagline: "Glow from within",
    desc: "A medical-grade chemical exfoliation that accelerates cell turnover, fades dark spots, and reveals fresh, radiant skin underneath.",
    duration: "30 min",
    price: "From ₹ 250",
    highlight: false,
  },
  {
    id: 4,
    icon: Shield,
    name: "Acne & Scar Treatment",
    tagline: "Clear, confident skin",
    desc: "A targeted multi-modality approach combining subcision, fillers, and laser to significantly reduce active acne and visible scarring.",
    duration: "75 min",
    price: "From ₹ 480",
    highlight: false,
  },
  {
    id: 5,
    icon: Sun,
    name: "Anti-Ageing Rejuvenation",
    tagline: "Turn back the clock",
    desc: "Collagen-stimulating treatments using HIFU, RF microneedling, or dermal fillers tailored to your unique facial anatomy and ageing concerns.",
    duration: "90 min",
    price: "From ₹ 800",
    highlight: false,
  },
  {
    id: 6,
    icon: Leaf,
    name: "Sensitive Skin Therapy",
    tagline: "Calm, soothe, restore",
    desc: "A gentle protocol designed for reactive or rosacea-prone skin, using calming actives and LED therapy to reduce redness and strengthen the barrier.",
    duration: "50 min",
    price: "From ₹ 300",
    highlight: false,
  },
];

const stats = [
  { value: "10k+", label: "Clients treated" },
  { value: "15+", label: "Years of expertise" },
  { value: "98%", label: "Satisfaction rate" },
  { value: "6", label: "Award-winning doctors" },
];

const testimonials = [
  {
    name: "Amirah S.",
    rating: 5,
    text: "My skin has never looked better. The HydraFacial left me glowing for weeks. The team at Therefore I'm genuinely cares about results.",
    treatment: "HydraFacial",
  },
  {
    name: "Rachel T.",
    rating: 5,
    text: "Three sessions of laser resurfacing and my acne scars are almost invisible. I wish I had come here sooner!",
    treatment: "Laser Resurfacing",
  },
  {
    name: "Zara M.",
    rating: 5,
    text: "The consultation was thorough and the doctor explained everything clearly. Booked via WhatsApp — so easy and fast.",
    treatment: "Brightening Peel",
  },
  {
    name: "Linh N.",
    rating: 5,
    text: "Premium experience from start to finish. The clinic is beautiful and the results speak for themselves.",
    treatment: "Anti-Ageing Rejuvenation",
  },
];

const faqs = [
  {
    q: "How do I book an appointment?",
    a: "The easiest way is via WhatsApp — just tap the 'Book on WhatsApp' button anywhere on this page and our team will respond within minutes to confirm your preferred date and treatment.",
  },
  {
    q: "Is the consultation free?",
    a: "Yes. Your first skin consultation with our doctors is complimentary. We'll assess your skin, discuss your goals, and recommend a personalised treatment plan — no pressure.",
  },
  {
    q: "How many sessions will I need?",
    a: "It depends on your skin concern. Some treatments show visible results in a single session (e.g. HydraFacial), while others like laser resurfacing and acne scar treatment work best as a course of 3–6 sessions.",
  },
  {
    q: "Is there any downtime?",
    a: "Most of our treatments have minimal to zero downtime. Laser treatments may cause mild redness for 24–48 hours. Our doctor will advise you fully during your consultation.",
  },
  {
    q: "Where are you located?",
    a: "We are located in Kannur. Exact address and directions are shared upon booking confirmation via WhatsApp.",
  },
];

// ─── Glow Orb (mouse-following) ───────────────────────────────────────────────
function GlowOrb() {
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [big, setBig] = useState(false);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      const el = (e.target as HTMLElement).closest("button, a, input");
      setBig(Boolean(el));
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden md:block"
      animate={{
        x: pos.x - (big ? 160 : 110),
        y: pos.y - (big ? 160 : 110),
        width: big ? 320 : 220,
        height: big ? 320 : 220,
        opacity: big ? 0.28 : 0.16,
      }}
      transition={{ type: "spring", stiffness: 140, damping: 22, mass: 0.4 }}
    >
      {/* Brand green glow orb */}
      <div
        className="h-full w-full rounded-full blur-3xl"
        style={{
          background: `radial-gradient(circle at 35% 35%, ${BRAND}cc, ${BRAND}55 50%, transparent 70%)`,
        }}
      />
    </motion.div>
  );
}

// ─── Floating WhatsApp CTA (persistent) ──────────────────────────────────────
function FloatingWA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={waLink("Hi! I'd like to book an appointment at Therefore I'm Holistic Cosmetology 😊")}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, scale: 0.7, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 20 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="fixed bottom-6 right-5 z-50 flex items-center gap-2.5 rounded-full px-5 py-3.5 text-sm font-semibold text-white shadow-2xl"
          style={{ background: "#25D366" }}
        >
          <MessageCircle className="h-5 w-5" />
          <span className="hidden sm:inline">Book via WhatsApp</span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-500",
        scrolled
          ? // Scrolled — slightly more defined, still soft
          "border-b border-black/5 bg-white/70 backdrop-blur-xl shadow-[0_2px_16px_rgba(0,0,0,0.05)]"
          : // Default — ultra subtle, mac-style glass
          "bg-white/10 backdrop-blur-xl"
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 py-4 sm:px-8">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 items-center justify-center rounded-full text-white text-xs font-bold shadow"
            style={{ background: BRAND }}
          >
            Ti
          </div>
          <div className="leading-none">
            <span
              className="block text-[17px] font-bold tracking-tight"
              style={{ fontFamily: "'DM Serif Display', serif", color: "#1a1a1a" }}
            >
              therefore i'm
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-black/40">
              Holistic Cosmetology
            </span>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-black/55 transition hover:text-black"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={waLink("Hi! I'd like to book an appointment at Therefore I'm Holistic Cosmetology 😊")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 shadow-lg"
            style={{ background: BRAND }}
          >
            <MessageCircle className="h-4 w-4" />
            Book on WhatsApp
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-full border border-black/10 p-2.5 text-black/60 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-black/5 bg-[#fdfcf9]/98 backdrop-blur-2xl md:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 text-sm font-medium text-black/65 transition hover:bg-black/[0.03]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={waLink("Hi! I'd like to book an appointment at Therefore I'm Holistic Cosmetology 😊")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold text-white"
                style={{ background: "#25D366" }}
              >
                <MessageCircle className="h-4 w-4" />
                Book on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
// ─── Hero Section ─────────────────────────────────────────────────────────────
function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} id="home" className="relative min-h-screen overflow-hidden">
      {/* Parallax hero image */}
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src="/hero-skin.jpg"
          alt="Flawless glowing skin"
          className="h-full w-full object-cover object-center"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent" />
      </motion.div>

      {/* Hero content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 flex min-h-screen flex-col justify-center px-5 pb-20 pt-32 sm:px-8"
      >
        <div className="mx-auto max-w-[1400px] w-full">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur-sm"
          >
            <div className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: BRAND }} />
            Award-winning Holistic Cosmetology
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-[820px] text-5xl font-light leading-[0.95] tracking-[-0.03em] text-white sm:text-7xl lg:text-8xl"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            Because your
            <br />
            <em className="not-italic" style={{ color: BRAND }}>skin</em> deserves
            <br />
            the best.
          </motion.h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="mt-6 max-w-[520px] text-base leading-8 text-white/70 sm:text-lg"
          >
            Medical-grade skincare treatments tailored to you. From HydraFacials to laser resurfacing — we deliver visible, lasting results.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <motion.a
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={waLink("Hi! I'd like to book a free consultation at Therefore I'm Holistic Cosmetology 😊")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-white shadow-xl transition"
              style={{ background: "#25D366" }}
            >
              <MessageCircle className="h-4 w-4" />
              Book Free Consultation
            </motion.a>

            <motion.a
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
            >
              Explore Services
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="mt-14 flex flex-wrap gap-6"
          >
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-sm">
                <div className="text-2xl font-semibold tracking-tight text-white" style={{ color: BRAND }}>
                  {s.value}
                </div>
                <div className="mt-0.5 text-xs text-white/60">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1 text-white/40"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>

      {/* Bottom nav cards */}
      <div className="absolute bottom-0 left-0 right-0 z-10 grid grid-cols-1 divide-x divide-white/10 border-t border-white/10 sm:grid-cols-3">
        {[
          { label: "About Us", sub: "Learn how we transform skin care" },
          { label: "Our Services", sub: "Explore expert skin care treatments" },
          { label: "Clinic Updates", sub: "Stay updated with the latest in skincare" },
        ].map((item) => (
          <a
            key={item.label}
            href={item.label === "About Us" ? "#about" : item.label === "Our Services" ? "#services" : "#contact"}
            className="group flex items-end justify-between bg-black/30 px-5 py-5 backdrop-blur-sm transition hover:bg-black/40"
          >
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/45">{item.label}</p>
              <p className="mt-1 text-base font-light text-white/85 leading-tight">{item.sub}</p>
            </div>
            <ArrowUpRight className="h-4 w-4 shrink-0 text-white/40 transition group-hover:text-white/80" />
          </a>
        ))}
      </div>
    </section>
  );
}

// ─── About Section ────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="about" className="bg-[#fdfcf9] py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="overflow-hidden rounded-[28px]"
              >
                <img
                  src="/treatment-facial.jpg"
                  alt="Facial treatment"
                  className="h-[320px] w-full object-cover sm:h-[400px]"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="mt-10 overflow-hidden rounded-[28px]"
              >
                <img
                  src="/clinic-interior.jpg"
                  alt="Clinic interior"
                  className="h-[320px] w-full object-cover sm:h-[400px]"
                />
              </motion.div>
            </div>
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 rounded-2xl bg-white px-6 py-4 shadow-2xl border border-black/5"
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full"
                  style={{ background: BRAND_LIGHT }}
                >
                  <Shield className="h-5 w-5" style={{ color: BRAND }} />
                </div>
                <div>
                  <p className="text-xs text-black/40 uppercase tracking-[0.14em]">Certified</p>
                  <p className="text-sm font-semibold text-[#1a1a1a]">Medical-Grade Clinic</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="pt-8 lg:pt-0"
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: BRAND }}>
              About Therefore I'm
            </p>
            <h2
              className="mt-4 text-4xl font-light leading-tight tracking-tight text-[#1a1a1a] sm:text-5xl"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Skin science meets
              <br />
              <em style={{ color: BRAND }} className="not-italic">personalised care</em>
            </h2>
            <p className="mt-6 text-base leading-8 text-black/60">
              Therefore I'm Holistic Cosmetology was founded on a simple belief: everyone deserves expert skin advice and visible results. Our team of certified dermatologists and aesthetic doctors combine the latest technology with a deeply personalised approach.
            </p>
            <p className="mt-4 text-base leading-8 text-black/60">
              We don't believe in one-size-fits-all. Every treatment plan starts with a thorough skin assessment so you get exactly what your skin needs — nothing more, nothing less.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-2">
              {[
                { icon: Heart, text: "Personalised treatment plans" },
                { icon: Shield, text: "Certified & experienced doctors" },
                { icon: Sparkles, text: "Medical-grade technology" },
                { icon: Leaf, text: "Gentle, skin-safe formulations" },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.text} className="flex items-start gap-3">
                    <div
                      className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      style={{ background: BRAND_LIGHT }}
                    >
                      <Icon className="h-4 w-4" style={{ color: BRAND }} />
                    </div>
                    <p className="text-sm leading-6 text-black/65">{item.text}</p>
                  </div>
                );
              })}
            </div>

            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              href={waLink("Hi! I'd like to book a free skin consultation at Therefore I'm Holistic Cosmetology 😊")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-white shadow-lg"
              style={{ background: "#25D366" }}
            >
              <MessageCircle className="h-4 w-4" />
              Book a Free Consultation
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Services Section ─────────────────────────────────────────────────────────
function Services() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="services" className="py-24 px-5 sm:px-8" style={{ background: "#f7f6f2" }}>
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-xs font-medium uppercase tracking-[0.2em]"
              style={{ color: BRAND }}
            >
              Our Services
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mt-4 max-w-[560px] text-4xl font-light leading-tight tracking-tight text-[#1a1a1a] sm:text-5xl"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Treatments crafted
              <br />for your unique skin
            </motion.h2>
          </div>

          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03 }}
            href={waLink("Hi! I'd like to learn more about Therefore I'm Holistic Cosmetology's treatments 😊")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition hover:bg-white"
            style={{ borderColor: BRAND, color: BRAND }}
          >
            View all treatments
            <ArrowRight className="h-4 w-4" />
          </motion.a>
        </div>

        {/* Service cards grid */}
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((svc, i) => {
            const Icon = svc.icon;
            const isOpen = selected === svc.id;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                whileHover={{ y: -5 }}
                onClick={() => setSelected(isOpen ? null : svc.id)}
                className={cn(
                  "group relative cursor-pointer overflow-hidden rounded-[28px] border p-6 transition-all duration-300",
                  svc.highlight
                    ? "border-transparent text-white"
                    : "border-black/8 bg-white hover:border-black/12",
                  isOpen && !svc.highlight && "border-[#8DC63F]/40"
                )}
                style={svc.highlight ? { background: BRAND } : {}}
              >
                {/* Icon */}
                <div
                  className={cn(
                    "mb-5 flex h-12 w-12 items-center justify-center rounded-full",
                    svc.highlight ? "bg-white/20" : ""
                  )}
                  style={!svc.highlight ? { background: BRAND_LIGHT } : {}}
                >
                  <Icon
                    className="h-5 w-5"
                    style={{ color: svc.highlight ? "#fff" : BRAND }}
                  />
                </div>

                {/* Content */}
                <p
                  className={cn(
                    "text-xs font-medium uppercase tracking-[0.16em]",
                    svc.highlight ? "text-white/70" : "text-black/40"
                  )}
                >
                  {svc.tagline}
                </p>
                <h3
                  className={cn(
                    "mt-2 text-xl font-semibold tracking-tight",
                    svc.highlight ? "text-white" : "text-[#1a1a1a]"
                  )}
                >
                  {svc.name}
                </h3>

                {/* Expandable desc */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className={cn(
                        "mt-3 text-sm leading-7 overflow-hidden",
                        svc.highlight ? "text-white/80" : "text-black/55"
                      )}
                    >
                      {svc.desc}
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* Meta row */}
                <div
                  className={cn(
                    "mt-5 flex items-center justify-between border-t pt-4 text-sm",
                    svc.highlight ? "border-white/20 text-white/70" : "border-black/6 text-black/50"
                  )}
                >
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {svc.duration}
                  </span>
                  <span className="font-semibold" style={{ color: svc.highlight ? "#fff" : BRAND }}>
                    {svc.price}
                  </span>
                </div>

                {/* Book CTA */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.a
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      href={waLink(`Hi! I'd like to book a ${svc.name} at Therefore I'm Holistic Cosmetology 😊`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-4 flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold transition"
                      style={{
                        background: svc.highlight ? "rgba(255,255,255,0.2)" : "#25D366",
                        color: svc.highlight ? "#fff" : "#fff",
                      }}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Book via WhatsApp
                    </motion.a>
                  )}
                </AnimatePresence>

                {/* Expand hint */}
                {!isOpen && (
                  <div
                    className={cn(
                      "mt-4 flex items-center gap-1 text-xs font-medium",
                      svc.highlight ? "text-white/60" : "text-black/35"
                    )}
                  >
                    Tap to learn more
                    <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Big WhatsApp CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[28px] bg-[#1a1a1a] px-7 py-8 sm:flex-row sm:rounded-[32px]"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/40">
              Not sure which treatment is right for you?
            </p>
            <h3 className="mt-2 text-2xl font-light text-white sm:text-3xl" style={{ fontFamily: "'DM Serif Display', serif" }}>
              Start with a{" "}
              <em className="not-italic" style={{ color: BRAND }}>free consultation</em>
            </h3>
          </div>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            href={waLink("Hi! I'm not sure which treatment I need. Can I book a free skin consultation at Therefore I'm? 😊")}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-white shadow-lg"
            style={{ background: "#25D366" }}
          >
            <MessageCircle className="h-4 w-4" />
            Chat with Us on WhatsApp
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Results / Treatment Image ────────────────────────────────────────────────
function Results() {
  return (
    <section id="results" className="relative overflow-hidden bg-[#fdfcf9] py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: BRAND }}>
              Real Results
            </p>
            <h2
              className="mt-4 text-4xl font-light leading-tight tracking-tight text-[#1a1a1a] sm:text-5xl"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Visible transformation
              <br />you can feel
            </h2>
            <p className="mt-6 text-base leading-8 text-black/60">
              Our clients consistently describe their experience as more than just a treatment — it's a confidence reset. With every session, we track your skin's progress and adjust your plan for optimal, lasting results.
            </p>

            {/* Testimonials */}
            <div className="mt-10 space-y-4">
              {testimonials.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-[22px] border border-black/6 bg-white p-5"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white"
                      style={{ background: BRAND }}
                    >
                      {t.name[0]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#1a1a1a]">{t.name}</p>
                        <span className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-white" style={{ background: BRAND }}>
                          {t.treatment}
                        </span>
                      </div>
                      <div className="mt-1 flex">
                        {Array.from({ length: t.rating }).map((_, j) => (
                          <Star key={j} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <p className="mt-2 text-sm leading-6 text-black/60">{t.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href={waLink("Hi! I'd like to book an appointment at Therefore I'm Holistic Cosmetology 😊")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full px-7 py-4 text-sm font-semibold text-white shadow-lg"
              style={{ background: "#25D366" }}
            >
              <MessageCircle className="h-4 w-4" />
              Get Your Skin Assessed
            </motion.a>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-[36px]">
              <img
                src="/treatment-laser.jpg"
                alt="Laser skin treatment"
                className="h-[600px] w-full object-cover"
              />
              <div className="absolute inset-0 rounded-[36px]" style={{ background: `linear-gradient(to top, ${BRAND}22, transparent 60%)` }} />
            </div>

            {/* Floating metric card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -left-6 top-10 rounded-[20px] bg-white p-5 shadow-2xl border border-black/5 lg:-left-10"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-black/40">Client satisfaction</p>
              <p className="mt-2 text-3xl font-bold tracking-tight" style={{ color: BRAND }}>98%</p>
              <div className="mt-2 h-1.5 w-32 overflow-hidden rounded-full bg-black/8">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "98%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, delay: 0.8 }}
                  className="h-full rounded-full"
                  style={{ background: BRAND }}
                />
              </div>
            </motion.div>

            {/* Floating "book" chip */}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              whileHover={{ scale: 1.05 }}
              href={waLink("Hi! I'd like to book at Therefore I'm Holistic Cosmetology 😊")}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -bottom-5 right-6 flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white shadow-2xl"
              style={{ background: "#25D366" }}
            >
              <MessageCircle className="h-4 w-4" />
              Book now
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ Section ──────────────────────────────────────────────────────────────
function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 px-5 sm:px-8" style={{ background: "#f7f6f2" }}>
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-16 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-medium uppercase tracking-[0.2em]" style={{ color: BRAND }}>
              FAQ
            </p>
            <h2
              className="mt-4 text-4xl font-light leading-tight tracking-tight text-[#1a1a1a] sm:text-5xl"
              style={{ fontFamily: "'DM Serif Display', serif" }}
            >
              Common
              <br />questions
            </h2>
            <p className="mt-5 text-base leading-8 text-black/55">
              Can't find your answer? Chat with us directly on WhatsApp — our team responds within minutes.
            </p>
            <motion.a
              whileHover={{ scale: 1.03 }}
              href={waLink("Hi! I have a question about Therefore I'm Holistic Cosmetology 😊")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-white"
              style={{ background: "#25D366" }}
            >
              <MessageCircle className="h-4 w-4" />
              Ask on WhatsApp
            </motion.a>
          </motion.div>

          {/* Accordion */}
          <div className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={cn(
                    "overflow-hidden rounded-[22px] border transition-all",
                    isOpen ? "border-[#8DC63F]/40 bg-white" : "border-black/8 bg-white"
                  )}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-sm font-semibold text-[#1a1a1a] sm:text-base">
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      style={{ background: isOpen ? BRAND : "#f0f0ee" }}
                    >
                      <ArrowRight
                        className="h-4 w-4 -rotate-45"
                        style={{ color: isOpen ? "#fff" : "#666" }}
                      />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p className="px-6 pb-6 text-sm leading-7 text-black/60">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact / Booking Section ────────────────────────────────────────────────
function Contact() {
  const bookingOptions = [
    {
      icon: MessageCircle,
      title: "WhatsApp Booking",
      desc: "Fastest way to book. Chat directly with our team and get confirmed in minutes.",
      cta: "Book via WhatsApp",
      href: waLink("Hi! I'd like to book an appointment at Therefore I'm Holistic Cosmetology 😊"),
      primary: true,
      color: "#25D366",
    },
    {
      icon: Phone,
      title: "Call Us",
      desc: "Prefer to speak with someone? Give us a call during clinic hours.",
      cta: "Call Now",
      href: "tel:+601112345678",
      primary: false,
      color: BRAND,
    },
    {
      icon: CalendarDays,
      title: "Specific Treatment",
      desc: "Already know what you need? Message us directly for the treatment of your choice.",
      cta: "Request Appointment",
      href: waLink("Hi! I'd like to request a specific treatment at Therefore I'm Holistic Cosmetology 😊"),
      primary: false,
      color: BRAND,
    },
  ];

  return (
    <section id="contact" className="bg-[#fdfcf9] py-24 px-5 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        {/* Header */}
        <div className="mb-14 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-medium uppercase tracking-[0.2em]"
            style={{ color: BRAND }}
          >
            Get in Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-4 text-4xl font-light leading-tight tracking-tight text-[#1a1a1a] sm:text-5xl"
            style={{ fontFamily: "'DM Serif Display', serif" }}
          >
            Start your skin journey today
          </motion.h2>
          <p className="mx-auto mt-4 max-w-[480px] text-base leading-7 text-black/55">
            Booking is effortless — just tap below and our team will guide you through everything.
          </p>
        </div>

        {/* Booking cards */}
        <div className="grid gap-5 md:grid-cols-3">
          {bookingOptions.map((opt, i) => {
            const Icon = opt.icon;
            return (
              <motion.a
                key={opt.title}
                href={opt.href}
                target={opt.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "group flex flex-col rounded-[28px] border p-7 transition-all",
                  opt.primary
                    ? "border-transparent text-white shadow-xl"
                    : "border-black/8 bg-white hover:border-black/12"
                )}
                style={opt.primary ? { background: "#25D366" } : {}}
              >
                <div
                  className={cn(
                    "mb-5 flex h-13 w-13 items-center justify-center rounded-full",
                    opt.primary ? "bg-white/25" : ""
                  )}
                  style={!opt.primary ? { background: BRAND_LIGHT } : {}}
                >
                  <Icon
                    className="h-6 w-6"
                    style={{ color: opt.primary ? "#fff" : opt.color }}
                  />
                </div>
                <h3
                  className={cn(
                    "text-xl font-semibold tracking-tight",
                    opt.primary ? "text-white" : "text-[#1a1a1a]"
                  )}
                >
                  {opt.title}
                </h3>
                <p
                  className={cn(
                    "mt-3 flex-1 text-sm leading-7",
                    opt.primary ? "text-white/80" : "text-black/55"
                  )}
                >
                  {opt.desc}
                </p>
                <div
                  className={cn(
                    "mt-6 inline-flex items-center gap-2 text-sm font-semibold transition",
                    opt.primary ? "text-white" : ""
                  )}
                  style={{ color: opt.primary ? "#fff" : opt.color }}
                >
                  {opt.cta}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </motion.a>
            );
          })}
        </div>

        {/* Location & hours */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-10 grid gap-5 overflow-hidden rounded-[28px] bg-[#1a1a1a] p-7 sm:grid-cols-3 sm:rounded-[32px] sm:p-8"
        >
          {[
            {
              icon: MapPin,
              label: "Location",
              value: "Kannur, Kerala",
              sub: "Exact address on booking",
            },
            {
              icon: Clock,
              label: "Hours",
              value: "Mon–Sat: 10am – 7pm",
              sub: "Sunday: 11am – 4pm",
            },
            {
              icon: MessageCircle,
              label: "WhatsApp",
              value: "+60 11-1234 5678",
              sub: "Fastest response channel",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-4">
                <div
                  className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                  style={{ background: `${BRAND}33` }}
                >
                  <Icon className="h-4.5 w-4.5" style={{ color: BRAND }} />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">
                    {item.label}
                  </p>
                  <p className="mt-1.5 text-base font-medium text-white">{item.value}</p>
                  <p className="mt-0.5 text-sm text-white/50">{item.sub}</p>
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="border-t border-black/6 bg-[#fdfcf9] px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-8 w-8 items-center justify-center rounded-full text-white text-xs font-bold"
              style={{ background: BRAND }}
            >
              Ti
            </div>
            <div>
              <p className="text-sm font-bold tracking-tight text-[#1a1a1a]" style={{ fontFamily: "'DM Serif Display', serif" }}>
                therefore i'm
              </p>
              <p className="text-[10px] uppercase tracking-[0.16em] text-black/35">Holistic Cosmetology</p>
            </div>
          </div>

          {/* Nav */}
          <div className="flex flex-wrap justify-center gap-6 sm:gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-black/45 transition hover:text-black"
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href={waLink("Hi! I'd like to book at Therefore I'm Holistic Cosmetology 😊")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white"
            style={{ background: "#25D366" }}
          >
            <MessageCircle className="h-4 w-4" />
            Book on WhatsApp
          </a>
        </div>

        <div className="mt-8 flex flex-col items-center gap-2 border-t border-black/6 pt-8 text-center sm:flex-row sm:justify-between">
          <p className="text-xs text-black/35">
            © {new Date().getFullYear()} Therefore I'm Holistic Cosmetology. All rights reserved.
          </p>
          <p className="text-xs text-black/30">
            Crafted with care for your skin ✦
          </p>
        </div>
      </div>
    </footer>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <main
      className="min-h-screen overflow-x-hidden antialiased"
      style={{ fontFamily: "'DM Sans', sans-serif", background: "#fdfcf9", color: "#1a1a1a" }}
    >
      <GlowOrb />
      <FloatingWA />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Results />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}

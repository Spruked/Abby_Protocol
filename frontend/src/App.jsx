import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Volume2,
  Clock,
  Mail,
  Shield,
  Heart,
  Users,
  Bookmark,
  Play,
  Pause,
  ChevronLeft,
  Settings,
  Send,
  Sparkles,
} from "lucide-react";

/* ---------- FONT LOADER ---------- */
const useFonts = () => {
  useEffect(() => {
    const link = document.createElement("link");
    link.href =
      "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500;9..144,600&family=Instrument+Sans:wght@400;500;600&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
    return () => link.parentNode?.removeChild(link);
  }, []);
};

/* ---------- THEMES ---------- */
const THEMES = {
  fortress: {
    name: "Fortress of Solitude",
    bg: "radial-gradient(ellipse at top, #1a2547 0%, #0a1128 40%, #050817 100%)",
    orbCore: "rgba(255, 232, 190, 0.95)",
    orbMid: "rgba(255, 210, 150, 0.5)",
    orbOuter: "rgba(120, 160, 230, 0.3)",
    accent: "#f5d896",
    text: "#e8edf7",
    subtle: "#8a9bc4",
    surface: "rgba(255,255,255,0.04)",
    border: "rgba(245, 216, 150, 0.15)",
  },
  warm: {
    name: "Warm Legacy",
    bg: "radial-gradient(ellipse at top, #2a1e15 0%, #1a110a 50%, #0a0604 100%)",
    orbCore: "rgba(255, 220, 170, 0.98)",
    orbMid: "rgba(230, 170, 100, 0.55)",
    orbOuter: "rgba(180, 120, 70, 0.25)",
    accent: "#e6b87a",
    text: "#f4ead8",
    subtle: "#b09a7a",
    surface: "rgba(255, 220, 170, 0.04)",
    border: "rgba(230, 184, 122, 0.18)",
  },
  modern: {
    name: "Modern Sacred Tech",
    bg: "radial-gradient(ellipse at top, #0e1419 0%, #06090d 60%, #000 100%)",
    orbCore: "rgba(230, 240, 255, 0.95)",
    orbMid: "rgba(140, 180, 230, 0.45)",
    orbOuter: "rgba(80, 120, 180, 0.2)",
    accent: "#9cc5ff",
    text: "#e4ebf5",
    subtle: "#6a7a94",
    surface: "rgba(255,255,255,0.03)",
    border: "rgba(156, 197, 255, 0.12)",
  },
};

/* ---------- ENHANCED ORB COMPONENT ---------- */
const Orb = ({ size = 260, theme, intensity = 1, pulseKey = 0, variant = "default" }) => {
  const t = theme;

  const coreVariants = {
    default: { scale: [1, 1.015, 1] },
    intense: { scale: [1, 1.08, 1] },
    gentle: { scale: [1, 1.008, 1] },
  };

  return (
    <div className="relative flex items-center justify-center" style={{ width: size * 2.4, height: size * 2.4 }}>
      {/* Deep space diffusion */}
      <motion.div
        animate={{ opacity: [0.25, 0.48, 0.25], scale: [1, 1.12, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: size * 2.6,
          height: size * 2.6,
          background: `radial-gradient(circle, ${t.orbOuter} 10%, transparent 70%)`,
          filter: "blur(45px)",
        }}
      />

      {/* Mid atmospheric glow */}
      <motion.div
        animate={{ opacity: [0.55, 0.9, 0.55], scale: [0.92, 1.06, 0.92] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        style={{
          width: size * 1.85,
          height: size * 1.85,
          background: `radial-gradient(circle, ${t.orbMid} 0%, transparent 72%)`,
          filter: "blur(28px)",
        }}
      />

      {/* Main luminous orb */}
      <motion.div
        key={pulseKey}
        className="absolute rounded-full overflow-hidden"
        animate={coreVariants[variant]}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          width: size,
          height: size,
          background: `radial-gradient(circle at 38% 32%, ${t.orbCore} 0%, ${t.orbMid} 48%, rgba(35,55,95,0.45) 82%, rgba(15,25,55,0.75) 100%)`,
          boxShadow: `
            0 0 ${72 * intensity}px ${t.orbMid},
            0 0 ${145 * intensity}px ${t.orbOuter},
            inset 0 0 55px rgba(255,235,180,0.25),
            inset -18px -28px 60px rgba(30,45,90,0.4)
          `,
        }}
      >
        {/* Slow rotating aurora layers */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            inset: 0,
            background: `conic-gradient(from 0deg, transparent 0%, ${t.orbCore}28 22%, transparent 45%, ${t.orbMid}38 65%, transparent 88%)`,
            mixBlendMode: "screen",
          }}
        />
        <motion.div
          animate={{ rotate: [360, 0] }}
          transition={{ duration: 62, repeat: Infinity, ease: "linear" }}
          style={{
            position: "absolute",
            inset: 0,
            background: `conic-gradient(from 120deg, transparent 10%, ${t.orbMid}25 35%, transparent 60%, ${t.orbCore}18 85%, transparent 100%)`,
            mixBlendMode: "screen",
          }}
        />

        {/* Glass highlight */}
        <div
          style={{
            position: "absolute",
            width: size * 0.38,
            height: size * 0.32,
            top: size * 0.14,
            left: size * 0.19,
            background: "radial-gradient(ellipse, rgba(255,255,255,0.45) 0%, transparent 75%)",
            filter: "blur(9px)",
            borderRadius: "50%",
          }}
        />
      </motion.div>

      {/* Enhanced drifting particles */}
      <Particles size={size * 2.4} count={18} theme={t} intensity={intensity} />
    </div>
  );
};

const Particles = ({ size, count, theme, intensity = 1 }) => {
  const particles = React.useMemo(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * size,
      y: Math.random() * size * 0.7,
      driftX: (Math.random() - 0.5) * (60 + Math.random() * 70),
      driftY: - (55 + Math.random() * 95),
      duration: 14 + Math.random() * 22,
      delay: Math.random() * 12,
      size: 1.2 + Math.random() * 2.2,
      opacity: 0.25 + Math.random() * 0.55,
    })), [count, size]
  );

  return (
    <div className="absolute inset-0 pointer-events-none" style={{ width: size, height: size }}>
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          initial={{ x: p.x, y: p.y, opacity: 0, scale: 0.6 }}
          animate={{
            x: p.x + p.driftX,
            y: p.y + p.driftY,
            opacity: [0, p.opacity, p.opacity * 0.9, 0],
            scale: [0.6, 1.1, 0.8],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
          style={{
            width: p.size,
            height: p.size,
            background: theme.orbCore,
            boxShadow: `0 0 ${p.size * 4}px ${theme.orbMid}`,
            filter: `blur(${p.size > 2 ? 0.5 : 0}px)`,
          }}
        />
      ))}
    </div>
  );
};

/* ---------- DRAMATIC TRANSITION VARIANTS ---------- */
const screenVariants = {
  splash1: {
    initial: { opacity: 0, scale: 0.92 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 1.08, transition: { duration: 1.1 } },
  },
  splash2: {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -60, transition: { duration: 0.9 } },
  },
  home: {
    initial: { opacity: 0, filter: "blur(12px)" },
    animate: { opacity: 1, filter: "blur(0px)" },
    exit: { opacity: 0, filter: "blur(8px)", transition: { duration: 0.8 } },
  },
  ask: {
    initial: { opacity: 0, x: -80, rotateY: -12 },
    animate: { opacity: 1, x: 0, rotateY: 0 },
    exit: { opacity: 0, x: 100, rotateY: 8, transition: { duration: 0.7 } },
  },
  hear: {
    initial: { opacity: 0, scale: 0.88, rotate: -4 },
    animate: { opacity: 1, scale: 1, rotate: 0 },
    exit: { opacity: 0, scale: 1.12, rotate: 6, transition: { duration: 0.85 } },
  },
  timeline: {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -90, transition: { duration: 0.75 } },
  },
  default: {
    initial: { opacity: 0, y: 50, scale: 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -30, scale: 1.04, transition: { duration: 0.65 } },
  },
};

/* ---------- SPLASH STAGE 1 ---------- */
const SplashStage1 = ({ theme, onEnter }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 1600);
    const t2 = setTimeout(() => setPhase(2), 3400);
    const t3 = setTimeout(() => setPhase(3), 5200);
    return () => clearAll([t1, t2, t3]);
  }, []);

  const clearAll = (timers) => timers.forEach(clearTimeout);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{ background: theme.bg }}
      variants={screenVariants.splash1}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 1.4 }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.55, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 3.2, ease: [0.23, 1, 0.32, 1] }}
      >
        <Orb size={235} theme={theme} intensity={0.85} variant="gentle" />
      </motion.div>

      <div className="h-40 mt-6 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {phase >= 1 && phase < 3 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 1.3 }}
            >
              <p style={{ fontFamily: "'Fraunces', serif", fontSize: "2rem", fontWeight: 300, color: theme.text }}>
                Hello, Abby.
              </p>
              {phase >= 2 && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  style={{
                    fontFamily: "'Instrument Sans', sans-serif",
                    fontSize: "1rem",
                    color: theme.subtle,
                    marginTop: "0.9rem",
                  }}
                >
                  This space was made for you.
                </motion.p>
              )}
            </motion.div>
          )}

          {phase >= 3 && (
            <motion.button
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03, boxShadow: `0 0 40px ${theme.orbMid}` }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnter}
              className="mt-4 px-14 py-4 rounded-full text-lg tracking-widest"
              style={{
                fontFamily: "'Fraunces', serif",
                background: theme.surface,
                border: `1px solid ${theme.border}`,
                color: theme.text,
                backdropFilter: "blur(12px)",
              }}
            >
              Come in
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

/* ---------- SPLASH STAGE 2 ---------- */
const SplashStage2 = ({ theme, onComplete }) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 900);
    const t2 = setTimeout(() => setPhase(2), 2700);
    const t3 = setTimeout(onComplete, 5400);
    return () => clearAll([t1, t2, t3]);
  }, [onComplete]);

  const clearAll = (timers) => timers.forEach(clearTimeout);

  return (
    <motion.div
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{ background: theme.bg }}
      variants={screenVariants.splash2}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.div
        initial={{ scale: 0.82, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 2.8, ease: "easeOut" }}
      >
        <Orb size={275} theme={theme} intensity={1.4} pulseKey={Date.now()} variant="intense" />
      </motion.div>

      <div className="h-32 mt-8">
        <AnimatePresence mode="wait">
          {phase >= 1 && (
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "2.6rem",
                fontWeight: 300,
                color: theme.text,
              }}
            >
              Hi baby girl.
            </motion.p>
          )}
          {phase >= 2 && (
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: "1.75rem",
                fontStyle: "italic",
                color: theme.accent,
                marginTop: "0.4rem",
              }}
            >
              I'm here.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

/* ---------- DASHBOARD ---------- */
const Dashboard = ({ theme, onNavigate, onOpenSettings }) => {
  const sections = [
    { key: "ask", icon: MessageCircle, label: "Ask Dad", description: "Ask me anything. I'll answer the way I would have.", large: true },
    { key: "hear", icon: Volume2, label: "Hear Dad", description: "My voice, when you need it." },
    { key: "letters", icon: Mail, label: "Letters", description: "Things I wrote, for you to find." },
    { key: "timeline", icon: Clock, label: "Timeline", description: "Stories from my life, in order." },
    { key: "family", icon: Users, label: "Family Stories", description: "Your grandfather Butch. Your people." },
    { key: "strength", icon: Shield, label: "Strength Mode", description: "For when you need to be strong." },
    { key: "comfort", icon: Heart, label: "Comfort Mode", description: "For when you need your dad." },
    { key: "marked", icon: Bookmark, label: "The Marked Ones", description: "The story I started for you." },
  ];

  return (
    <motion.div
      className="min-h-screen pb-12"
      style={{ background: theme.bg }}
      variants={screenVariants.home}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="max-w-5xl mx-auto px-6 py-10 md:px-12 md:py-16">
        <motion.div
          className="flex items-center justify-between mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-5">
            <div className="scale-[0.32] -ml-20 -my-20 opacity-90">
              <Orb size={150} theme={theme} intensity={0.55} variant="gentle" />
            </div>
            <div>
              <p className="uppercase tracking-[0.18em] text-xs" style={{ color: theme.subtle, fontFamily: "'Instrument Sans', sans-serif" }}>
                Abby Protocol
              </p>
              <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: "1.75rem", color: theme.text }}>
                Home
              </h1>
            </div>
          </div>

          <motion.button
            whileHover={{ rotate: 90 }}
            onClick={onOpenSettings}
            className="p-4 rounded-full"
            style={{ background: theme.surface, border: `1px solid ${theme.border}` }}
          >
            <Settings size={19} color={theme.subtle} />
          </motion.button>
        </motion.div>

        <motion.div
          className="rounded-3xl p-10 mb-10 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${theme.surface}88, transparent)`,
            border: `1px solid ${theme.border}`,
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="flex gap-2 mb-5">
            <Sparkles size={16} color={theme.accent} />
            <span className="uppercase text-xs tracking-widest" style={{ color: theme.accent }}>Today</span>
          </div>
          <p style={{
            fontFamily: "'Fraunces', serif",
            fontSize: "1.65rem",
            lineHeight: 1.5,
            fontStyle: "italic",
            color: theme.text,
            maxWidth: "46rem"
          }}>
            "The strongest people I've known were the ones who survived something and stayed gentle anyway. That's what I hope for you."
          </p>
          <p style={{ color: theme.subtle, marginTop: "1.1rem", fontSize: "0.85rem" }}>— from a letter, 2025</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {sections.map((section, index) => (
            <motion.div
              key={section.key}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + index * 0.07 }}
              className={section.large ? "md:col-span-2" : ""}
            >
              <SectionTile
                icon={section.icon}
                label={section.label}
                description={section.description}
                onClick={() => onNavigate(section.key)}
                theme={theme}
                large={section.large}
              />
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="text-center mt-16 text-sm italic"
          style={{ color: theme.subtle, fontFamily: "'Fraunces', serif" }}
        >
          I love you, baby girl. — Dad
        </motion.p>
      </div>
    </motion.div>
  );
};

/* ---------- SECTION TILE ---------- */
const SectionTile = ({ icon: Icon, label, description, onClick, theme, large }) => (
  <motion.button
    onClick={onClick}
    className={`text-left rounded-3xl p-8 transition-all ${large ? "md:col-span-2" : ""}`}
    style={{
      background: theme.surface,
      border: `1px solid ${theme.border}`,
      backdropFilter: "blur(14px)",
    }}
    whileHover={{
      scale: 1.012,
      background: "rgba(255,255,255,0.07)",
      boxShadow: `0 0 35px ${theme.orbOuter}`,
    }}
    whileTap={{ scale: 0.985 }}
  >
    <div className="flex items-start gap-6">
      <div
        className="p-4 rounded-2xl flex-shrink-0"
        style={{ background: `linear-gradient(135deg, ${theme.orbMid}, ${theme.orbOuter})` }}
      >
        <Icon size={24} color={theme.text} strokeWidth={1.4} />
      </div>
      <div>
        <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: "1.28rem", color: theme.text, fontWeight: 400 }}>
          {label}
        </h3>
        <p style={{
          fontFamily: "'Instrument Sans', sans-serif",
          fontSize: "0.9rem",
          color: theme.subtle,
          marginTop: "0.45rem",
          lineHeight: 1.55,
        }}>
          {description}
        </p>
      </div>
    </div>
  </motion.button>
);

/* ---------- SHARED SCREEN HEADER ---------- */
const ScreenHeader = ({ title, theme, onBack }) => (
  <div className="flex items-center gap-4 mb-10">
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onBack}
      className="p-3 rounded-full"
      style={{ background: theme.surface, border: `1px solid ${theme.border}` }}
    >
      <ChevronLeft size={22} color={theme.text} />
    </motion.button>
    <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: "1.85rem", color: theme.text, fontWeight: 400 }}>
      {title}
    </h2>
  </div>
);

/* ---------- ASK DAD ---------- */
const AskDad = ({ theme, onBack }) => {
  const [messages, setMessages] = useState([{ from: "dad", text: "I'm here, baby. What's on your mind?", provenance: "synthesized" }]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const send = useCallback(async () => {
    if (!input.trim() || isLoading) return;
    const question = input;
    setMessages(prev => [...prev, { from: "abby", text: question }]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/abby/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, abby_age: 14, mode: "normal" }),
      });
      const data = await res.json();
      setMessages(prev => [...prev, {
        from: "dad",
        text: data.text,
        provenance: data.provenance,
      }]);
    } catch {
      setMessages(prev => [...prev, {
        from: "dad",
        text: "I'm having trouble reaching my thoughts right now, baby. Try again in a moment.",
        provenance: "synthesized",
      }]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading]);

  return (
    <motion.div
      className="min-h-screen"
      style={{ background: theme.bg }}
      variants={screenVariants.ask}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="max-w-3xl mx-auto px-6 py-10 md:px-10 h-screen flex flex-col">
        <ScreenHeader title="Ask Dad" theme={theme} onBack={onBack} />

        <div className="flex-1 overflow-y-auto space-y-6 pr-2">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.from === "abby" ? "justify-end" : "justify-start"}`}
            >
              <div
                className="max-w-[82%] rounded-3xl px-6 py-4"
                style={{
                  background: msg.from === "dad"
                    ? `linear-gradient(135deg, ${theme.orbMid}30, ${theme.surface})`
                    : theme.surface,
                  border: `1px solid ${theme.border}`,
                  fontFamily: msg.from === "dad" ? "'Fraunces', serif" : "'Instrument Sans', sans-serif",
                  color: theme.text,
                  fontSize: msg.from === "dad" ? "1.07rem" : "0.96rem",
                }}
              >
                {msg.text}
                {msg.from === "dad" && msg.provenance && (
                  <p className="mt-2 text-[10px] uppercase tracking-wider" style={{
                    color: msg.provenance === "real_recording" ? "#f59e0b" : theme.subtle,
                    fontFamily: "'Instrument Sans', sans-serif",
                  }}>
                    {msg.provenance === "real_recording" ? "● Original Voice" : "○ Synthesized"}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="rounded-3xl px-6 py-4" style={{
                background: `linear-gradient(135deg, ${theme.orbMid}30, ${theme.surface})`,
                border: `1px solid ${theme.border}`,
              }}>
                <p style={{ fontFamily: "'Fraunces', serif", color: theme.subtle, fontSize: "1.07rem", fontStyle: "italic" }}>
                  Dad is thinking…
                </p>
              </div>
            </motion.div>
          )}
          <div ref={endRef} />
        </div>

        <div className="mt-6 p-3 rounded-3xl" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
          <div className="flex gap-3">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === "Enter" && send()}
              placeholder="Ask me anything, baby girl…"
              className="flex-1 bg-transparent outline-none px-4 text-base"
              style={{ color: theme.text, fontFamily: "'Instrument Sans', sans-serif" }}
            />
            <motion.button
              onClick={send}
              disabled={isLoading}
              whileHover={{ scale: isLoading ? 1 : 1.08 }}
              whileTap={{ scale: isLoading ? 1 : 0.92 }}
              className="p-4 rounded-2xl"
              style={{
                background: `linear-gradient(135deg, ${theme.orbMid}, ${theme.orbOuter})`,
                opacity: isLoading ? 0.45 : 1,
                cursor: isLoading ? "not-allowed" : "pointer",
              }}
            >
              <Send size={18} color={theme.text} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ---------- HEAR DAD ---------- */
const HearDad = ({ theme, onBack }) => {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [tracks, setTracks] = useState([]);
  const [activeTrack, setActiveTrack] = useState(null);

  useEffect(() => {
    fetch("/api/hear-dad/tracks")
      .then(r => r.json())
      .then(d => {
        const t = d.tracks || [];
        setTracks(t);
        if (t.length > 0) setActiveTrack(t[0]);
      })
      .catch(err => console.error("Failed to load tracks:", err));
  }, []);

  return (
    <motion.div
      className="min-h-screen"
      style={{ background: theme.bg }}
      variants={screenVariants.hear}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="max-w-3xl mx-auto px-6 py-10">
        <ScreenHeader title="Hear Dad" theme={theme} onBack={onBack} />

        <div
          className="rounded-2xl p-8 mb-8 flex flex-col items-center"
          style={{
            background: `linear-gradient(135deg, ${theme.surface}, transparent)`,
            border: `1px solid ${theme.border}`,
          }}
        >
          <div className="mb-6">
            <Orb size={130} theme={theme} intensity={playing ? 1.2 : 0.7} />
          </div>
          <p style={{ fontFamily: "'Fraunces', serif", fontSize: "1.3rem", color: theme.text, fontWeight: 400 }}>
            {activeTrack?.title || "No recordings yet"}
          </p>
          <p style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: "0.85rem", color: theme.subtle, marginTop: "0.3rem" }}>
            {activeTrack?.date ? `Recorded ${activeTrack.date}` : ""}
          </p>

          <div className="w-full max-w-md mt-6">
            <div className="h-1 rounded-full overflow-hidden" style={{ background: theme.border }}>
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${theme.accent}, ${theme.orbCore})`,
                  width: `${progress * 100}%`,
                }}
              />
            </div>
            <div
              className="flex justify-between mt-2"
              style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: "0.72rem", color: theme.subtle }}
            >
              <span>0:00</span>
              <span>{activeTrack?.length || "0:00"}</span>
            </div>
          </div>

          <motion.button
            onClick={() => setPlaying((p) => !p)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-6 p-4 rounded-full"
            style={{
              background: `linear-gradient(135deg, ${theme.orbCore}, ${theme.accent})`,
              boxShadow: `0 0 24px ${theme.orbMid}`,
            }}
          >
            {playing ? (
              <Pause size={22} color="#1a1a1a" strokeWidth={2} />
            ) : (
              <Play size={22} color="#1a1a1a" strokeWidth={2} />
            )}
          </motion.button>
        </div>

        <p style={{
          fontFamily: "'Instrument Sans', sans-serif",
          fontSize: "0.72rem",
          color: theme.subtle,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          fontWeight: 500,
          marginBottom: "1rem",
        }}>
          More
        </p>
        <div className="space-y-2">
          {tracks.slice(1).map((t, i) => (
            <motion.button
              key={t.id || i}
              onClick={() => { setActiveTrack(t); setPlaying(false); setProgress(0); }}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ background: "rgba(255,255,255,0.06)" }}
              className="w-full flex items-center justify-between rounded-xl p-4 transition-all"
              style={{ background: theme.surface, border: `1px solid ${theme.border}` }}
            >
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-full" style={{ background: theme.border }}>
                  <Play size={13} color={theme.text} strokeWidth={2} />
                </div>
                <div className="text-left">
                  <p style={{ fontFamily: "'Fraunces', serif", fontSize: "1rem", color: theme.text, fontWeight: 400 }}>
                    {t.title}
                  </p>
                  <p style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: "0.78rem", color: theme.subtle, marginTop: "0.2rem" }}>
                    {t.date}
                  </p>
                </div>
              </div>
              <span style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: "0.82rem", color: theme.subtle }}>
                {t.length}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/* ---------- TIMELINE ---------- */
const Timeline = ({ theme, onBack }) => {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetch("/api/timeline")
      .then(r => r.json())
      .then(d => setEntries(d.data || []))
      .catch(err => console.error("Failed to load timeline:", err));
  }, []);

  return (
    <motion.div
      className="min-h-screen"
      style={{ background: theme.bg }}
      variants={screenVariants.timeline}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="max-w-3xl mx-auto px-6 py-10">
        <ScreenHeader title="Timeline" theme={theme} onBack={onBack} />

        <div className="relative pl-8">
          <div
            className="absolute left-2 top-2 bottom-2 w-px"
            style={{ background: theme.border }}
          />
          {entries.map((e, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              className="relative mb-7"
            >
              <div
                className="absolute -left-[27px] top-1.5 w-3 h-3 rounded-full"
                style={{ background: theme.accent, boxShadow: `0 0 12px ${theme.orbMid}` }}
              />
              <p style={{ fontFamily: "'Instrument Sans', sans-serif", fontSize: "0.75rem", color: theme.subtle, letterSpacing: "0.14em", fontWeight: 500 }}>
                {e.year}
              </p>
              <p style={{ fontFamily: "'Fraunces', serif", fontSize: "1.15rem", color: theme.text, fontWeight: 400, marginTop: "0.25rem", lineHeight: 1.4 }}>
                {e.title}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

/* ---------- PLACEHOLDER SCREEN ---------- */
const PlaceholderScreen = ({ theme, onBack, title, note }) => (
  <motion.div
    className="min-h-screen"
    style={{ background: theme.bg }}
    variants={screenVariants.default}
    initial="initial"
    animate="animate"
    exit="exit"
  >
    <div className="max-w-3xl mx-auto px-6 py-10">
      <ScreenHeader title={title} theme={theme} onBack={onBack} />
      <div className="rounded-3xl p-16 text-center" style={{ background: theme.surface, border: `1px solid ${theme.border}` }}>
        <Orb size={155} theme={theme} intensity={0.9} />
        <p className="mt-10 text-xl leading-relaxed" style={{ fontFamily: "'Fraunces', serif", fontStyle: "italic", color: theme.text }}>
          {note}
        </p>
      </div>
    </div>
  </motion.div>
);

/* ---------- SETTINGS ---------- */
const SettingsPanel = ({ theme, currentKey, onChange, onClose }) => (
  <motion.div
    className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/70 backdrop-blur-md"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.88, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.92, opacity: 0 }}
      onClick={e => e.stopPropagation()}
      className="w-full max-w-md rounded-3xl p-8"
      style={{ background: theme.bg, border: `1px solid ${theme.border}` }}
    >
      <p className="uppercase tracking-widest text-sm" style={{ color: theme.subtle }}>Theme</p>
      <h3 className="text-2xl mt-2 mb-6" style={{ fontFamily: "'Fraunces', serif", color: theme.text }}>
        How would you like this to feel?
      </h3>

      <div className="space-y-3">
        {Object.entries(THEMES).map(([key, t]) => (
          <button
            key={key}
            onClick={() => onChange(key)}
            className="w-full flex gap-5 items-center p-5 rounded-2xl transition-all text-left"
            style={{
              background: currentKey === key ? t.surface : "transparent",
              border: `1px solid ${currentKey === key ? t.accent : theme.border}`,
            }}
          >
            <div className="w-14 h-14 rounded-full flex-shrink-0" style={{
              background: `radial-gradient(circle at 35% 35%, ${t.orbCore}, ${t.orbMid} 55%)`,
              boxShadow: `0 0 22px ${t.orbOuter}`,
            }} />
            <div>
              <p style={{ fontFamily: "'Fraunces', serif", color: theme.text, fontSize: "1.15rem" }}>{t.name}</p>
            </div>
          </button>
        ))}
      </div>

      <button
        onClick={onClose}
        className="mt-8 w-full py-4 rounded-2xl"
        style={{ background: theme.surface, border: `1px solid ${theme.border}`, color: theme.text }}
      >
        Done
      </button>
    </motion.div>
  </motion.div>
);

/* ---------- MAIN APP ---------- */
export default function AbbyDashboard() {
  useFonts();

  const [scene, setScene] = useState("splash1");
  const [themeKey, setThemeKey] = useState("fortress");
  const [showSettings, setShowSettings] = useState(false);

  const theme = THEMES[themeKey];

  const placeholders = {
    letters: "Your letters will live here — the ones I wrote for you to find, at the times you needed them.",
    family: "Stories about your grandfather Butch, your grandmother Mary, the people you came from — so you know who raised me, and through me, who helped raise you.",
    strength: "For the hard days. Things I'd tell you when you need to stand up and keep going.",
    comfort: "For when it hurts. Things I'd say if I could hold you right now.",
    marked: "The Marked Ones. The story I started for you. Chapter One is here.",
  };

  return (
    <div className="w-full min-h-screen overflow-hidden" style={{ background: theme.bg }}>
      <AnimatePresence mode="wait">
        {scene === "splash1" && <SplashStage1 key="s1" theme={theme} onEnter={() => setScene("splash2")} />}
        {scene === "splash2" && <SplashStage2 key="s2" theme={theme} onComplete={() => setScene("home")} />}
        {scene === "home" && (
          <Dashboard
            key="home"
            theme={theme}
            onNavigate={setScene}
            onOpenSettings={() => setShowSettings(true)}
          />
        )}
        {scene === "ask" && <AskDad key="ask" theme={theme} onBack={() => setScene("home")} />}
        {scene === "hear" && <HearDad key="hear" theme={theme} onBack={() => setScene("home")} />}
        {scene === "timeline" && <Timeline key="timeline" theme={theme} onBack={() => setScene("home")} />}

        {["letters", "family", "strength", "comfort", "marked"].includes(scene) && (
          <PlaceholderScreen
            key={scene}
            theme={theme}
            title={
              scene === "letters" ? "Letters" :
              scene === "family" ? "Family Stories" :
              scene === "strength" ? "Strength Mode" :
              scene === "comfort" ? "Comfort Mode" : "The Marked Ones"
            }
            note={placeholders[scene]}
            onBack={() => setScene("home")}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showSettings && (
          <SettingsPanel
            theme={theme}
            currentKey={themeKey}
            onChange={setThemeKey}
            onClose={() => setShowSettings(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

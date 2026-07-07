import { motion } from "framer-motion";
import { Sparkle, Play, ChatCircleDots, Compass } from "@phosphor-icons/react";
import { ILLUSTRATIONS, KAI_AVATAR } from "../../lib/assets";
import { Container } from "./Shared";

const spring = { type: "spring", stiffness: 80, damping: 18 };

export const Hero = () => (
  <section id="top" className="relative overflow-hidden pt-36 pb-24 md:pt-44 md:pb-32">
    <div className="absolute inset-0 -z-10 pointer-events-none">
      <motion.div
        animate={{ x: [0, 40, -20, 0], y: [0, -30, 20, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -right-32 w-[36rem] h-[36rem] rounded-full bg-gradient-to-tr from-rose-100 via-indigo-100 to-amber-50 blur-3xl opacity-90"
      />
      <motion.div
        animate={{ x: [0, -30, 20, 0], y: [0, 20, -30, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 -left-40 w-[30rem] h-[30rem] rounded-full bg-gradient-to-br from-amber-50 via-rose-50 to-purple-100 blur-3xl opacity-80"
      />
    </div>

    <Container>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12 items-center">
        <div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={spring}>
            <span data-testid="hero-badge" className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium bg-white border border-gray-100 shadow-sm text-gray-600">
              <Sparkle size={16} weight="duotone" className="text-amber-400" />
              Meet Kai, your career companion
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.1 }}
            data-testid="hero-headline"
            className="mt-8 font-heading text-5xl sm:text-6xl lg:text-7xl tracking-tighter leading-[1.05] font-medium text-gray-900"
          >
            Discover who
            <br />
            you're becoming.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-orange-400 to-indigo-400">
              Not just what to study.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.2 }}
            className="mt-8 text-lg text-gray-600 leading-relaxed max-w-lg"
          >
            Kai gets to know you — your curiosity, your strengths, the way you think.
            Then Kai stays with you, guiding every step from first questions to future plans.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <a
              href="#final-cta"
              data-testid="hero-cta-start"
              className="rounded-full bg-gray-900 text-white px-8 py-4 font-medium text-center hover:bg-gray-700 hover:scale-[1.03] transition-all shadow-lg shadow-gray-900/20"
            >
              Start your journey
            </a>
            <a
              href="#meet-kai"
              data-testid="hero-cta-demo"
              className="rounded-full bg-white text-gray-900 px-8 py-4 font-medium border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all inline-flex items-center justify-center gap-2"
            >
              <Play size={18} weight="duotone" className="text-indigo-500" />
              Watch demo
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-8 text-sm text-gray-400"
          >
            Free to begin · 20 minutes · Yours for years
          </motion.p>
        </div>

        <div className="relative" data-testid="hero-visual">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...spring, delay: 0.2 }}
            className="relative mx-auto max-w-md"
          >
            <motion.img
              src={ILLUSTRATIONS.hero}
              alt="Kai, your AI career companion, welcoming you to a winding path of possibilities"
              className="w-full rounded-[2.5rem] shadow-[0_24px_80px_rgba(180,140,120,0.25)]"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 0.6 }}
              className="absolute -left-6 sm:-left-14 top-10 bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-3xl rounded-tl-sm px-5 py-4 max-w-[240px]"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <img src={KAI_AVATAR} alt="Kai" className="w-5 h-5 rounded-full object-cover object-top bg-rose-100" />
                <span className="text-xs font-semibold text-gray-500">Kai</span>
                <ChatCircleDots size={14} weight="duotone" className="text-indigo-400" />
              </div>
              <p className="text-sm text-gray-800 leading-snug">
                You light up when you talk about building things. Want to explore why?
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...spring, delay: 0.85 }}
              className="absolute -right-4 sm:-right-12 bottom-24 bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-3xl px-5 py-4"
            >
              <div className="flex items-center gap-2 mb-2">
                <Compass size={16} weight="duotone" className="text-rose-400" />
                <span className="text-xs font-semibold text-gray-500">Your Compass</span>
              </div>
              <div className="space-y-2 w-40">
                {[
                  ["Curiosity", "w-[92%]", "bg-rose-300"],
                  ["Creating", "w-[78%]", "bg-indigo-300"],
                  ["Leading", "w-[64%]", "bg-amber-300"],
                ].map(([label, w, color]) => (
                  <div key={label}>
                    <div className="flex justify-between text-[10px] text-gray-500 mb-0.5">
                      <span>{label}</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-gray-100 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ delay: 1.1, duration: 1, ease: "easeOut" }}
                        className={`h-full rounded-full ${color} ${w}`}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...spring, delay: 1.05 }}
              className="absolute left-8 -bottom-6 bg-white/80 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] rounded-full px-5 py-2.5 flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-medium text-gray-600">Compass complete · Deep Dive unlocked</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </Container>
  </section>
);

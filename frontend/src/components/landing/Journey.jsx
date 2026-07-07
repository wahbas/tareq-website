import { motion } from "framer-motion";
import { CheckCircle, Compass, MagnifyingGlass, Wrench, Heartbeat, Sparkle } from "@phosphor-icons/react";
import { ILLUSTRATIONS } from "../../lib/assets";
import { Container, Eyebrow, FadeIn } from "./Shared";

const stages = [
  { icon: Compass, name: "Compass", desc: "Your foundation. Who you are, mapped with care.", state: "done", color: "text-rose-400", bg: "bg-rose-50 border-rose-100" },
  { icon: MagnifyingGlass, name: "Deep Dive", desc: "Go deeper into the paths that pulled at you.", state: "active", color: "text-indigo-500", bg: "bg-indigo-50 border-indigo-100" },
  { icon: Wrench, name: "Skills Audit", desc: "See the gap between today-you and future-you.", state: "next", color: "text-amber-500", bg: "bg-amber-50 border-amber-100" },
  { icon: Heartbeat, name: "Career Pulse", desc: "Feel what real careers are actually like.", state: "next", color: "text-emerald-500", bg: "bg-emerald-50 border-emerald-100" },
  { icon: Sparkle, name: "What's next", desc: "New modules arrive as you grow. Kai grows too.", state: "future", color: "text-purple-400", bg: "bg-purple-50 border-purple-100" },
];

export const Journey = () => (
  <section id="journey" className="py-24 md:py-32 overflow-hidden">
    <Container>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-16">
        <FadeIn>
          <Eyebrow>Your journey</Eyebrow>
          <h2 className="font-heading text-4xl sm:text-5xl tracking-tight leading-tight font-medium text-gray-900">
            The assessment is
            <br />
            only the beginning.
          </h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="text-lg text-gray-600 leading-relaxed lg:max-w-md">
            Tareeq unfolds over months, not minutes. Each module builds on the last — and Kai carries everything forward.
          </p>
        </FadeIn>
      </div>

      <FadeIn delay={0.1}>
        <img
          src={ILLUSTRATIONS.journey}
          alt="Kai walking a winding pastel path toward a warm sunrise horizon"
          loading="lazy"
          className="w-full rounded-[2.5rem] shadow-[0_24px_80px_rgba(180,140,120,0.2)] mb-16 max-h-[420px] object-cover"
        />
      </FadeIn>

      <div className="relative" data-testid="journey-timeline">
        <div className="hidden lg:block absolute top-7 left-[10%] right-[10%] h-px bg-gradient-to-r from-rose-200 via-indigo-200 to-purple-200" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {stages.map((s, i) => {
            const Icon = s.icon;
            return (
              <FadeIn key={s.name} delay={i * 0.12} data-testid={`journey-stage-${i + 1}`}>
                <div className="relative flex lg:flex-col items-start lg:items-center gap-4 lg:text-center">
                  <div className={`relative shrink-0 w-14 h-14 rounded-2xl border ${s.bg} flex items-center justify-center shadow-sm`}>
                    <Icon size={26} weight="duotone" className={s.color} />
                    {s.state === "done" && (
                      <CheckCircle size={20} weight="fill" className="absolute -top-2 -right-2 text-emerald-400 bg-white rounded-full" />
                    )}
                    {s.state === "active" && (
                      <motion.span
                        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-2xl border-2 border-indigo-300"
                      />
                    )}
                  </div>
                  <div>
                    <p className="font-heading font-medium text-gray-900 flex lg:justify-center items-center gap-1.5">
                      {s.name}
                      {s.state === "done" && <span className="text-xs text-emerald-500 font-body">✓ done</span>}
                      {s.state === "active" && <span className="text-xs text-indigo-500 font-body">in progress</span>}
                    </p>
                    <p className="mt-1 text-sm text-gray-500 leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </Container>
  </section>
);

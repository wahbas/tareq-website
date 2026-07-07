import { motion } from "framer-motion";
import { ILLUSTRATIONS, KAI_AVATAR } from "../../lib/assets";
import { Container, Eyebrow, FadeIn } from "./Shared";

const PhoneFrame = ({ children, className = "" }) => (
  <div className={`rounded-[2.2rem] border border-gray-200 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.1)] p-2.5 ${className}`}>
    <div className="rounded-[1.8rem] overflow-hidden">{children}</div>
  </div>
);

const DarkAssessment = () => (
  <div className="bg-gray-900 p-6 h-full min-h-[420px] flex flex-col">
    <div className="flex items-center gap-2 mb-6">
      <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-rose-400 via-orange-300 to-indigo-300" />
      <span className="text-xs text-gray-400">Compass · Question 12 of 24</span>
    </div>
    <div className="h-1 rounded-full bg-gray-800 mb-8 overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: "50%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="h-full rounded-full bg-gradient-to-r from-rose-400 to-indigo-400"
      />
    </div>
    <p className="text-white text-lg font-heading leading-snug mb-6">
      When you lose track of time, what are you usually doing?
    </p>
    <div className="space-y-3 mt-auto">
      {["Building or fixing something", "Talking through big ideas", "Creating something beautiful"].map((o, i) => (
        <div
          key={o}
          className={`rounded-2xl px-4 py-3.5 text-sm ${
            i === 0 ? "bg-indigo-500/20 border border-indigo-400/40 text-indigo-200" : "bg-gray-800 text-gray-300 border border-transparent"
          }`}
        >
          {o}
        </div>
      ))}
    </div>
  </div>
);

const ProfileCard = () => (
  <div className="bg-gradient-to-br from-rose-50 via-white to-indigo-50 p-6 h-full min-h-[420px]">
    <p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-4">Your Compass</p>
    <div className="flex items-center gap-3 mb-6">
      <span className="w-12 h-12 rounded-full bg-gradient-to-tr from-rose-400 via-orange-300 to-indigo-300 shadow-md" />
      <div>
        <p className="font-heading font-medium text-gray-900">Layla, 17</p>
        <p className="text-xs text-gray-500">The Curious Builder</p>
      </div>
    </div>
    {[
      ["Curiosity", 92, "bg-rose-300"],
      ["Making things", 85, "bg-indigo-300"],
      ["Independence", 78, "bg-amber-300"],
      ["Helping others", 71, "bg-emerald-300"],
    ].map(([label, v, color]) => (
      <div key={label} className="mb-4">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>{label}</span>
          <span>{v}</span>
        </div>
        <div className="h-2 rounded-full bg-white overflow-hidden shadow-inner">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${v}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`h-full rounded-full ${color}`}
          />
        </div>
      </div>
    ))}
    <div className="mt-6 rounded-2xl bg-white border border-gray-100 p-4 shadow-sm">
      <p className="text-xs font-semibold text-indigo-500 mb-1">Top match today</p>
      <p className="text-sm text-gray-800">Product Design · 91% fit</p>
    </div>
  </div>
);

const KaiChat = () => (
  <div className="bg-white p-6 h-full min-h-[420px] flex flex-col">
    <div className="flex items-center gap-2 mb-6">
      <img src={KAI_AVATAR} alt="Kai" className="w-7 h-7 rounded-full object-cover object-top bg-rose-100" />
      <div>
        <p className="text-xs font-semibold text-gray-900">Kai</p>
        <p className="text-[10px] text-emerald-500">online</p>
      </div>
    </div>
    <div className="space-y-3 flex-1">
      <div className="bg-indigo-50 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-800 max-w-[90%]">
        Hey Layla — it's been a week since your Figma course. How did the last project feel?
      </div>
      <div className="bg-gray-900 text-white rounded-2xl rounded-tr-sm px-4 py-3 text-sm max-w-[85%] ml-auto">
        Honestly? I loved it. Stayed up till 2am designing 😅
      </div>
      <div className="bg-indigo-50 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-gray-800 max-w-[90%]">
        That 2am feeling is data. Remember when coding felt like homework? This feels like play. That difference matters.
      </div>
    </div>
    <div className="mt-4 rounded-full bg-gray-50 border border-gray-100 px-4 py-2.5 text-sm text-gray-400">
      Message Kai…
    </div>
  </div>
);

export const Screenshots = () => (
  <section className="py-24 md:py-32 relative overflow-hidden">
    <Container>
      <FadeIn className="max-w-2xl mx-auto text-center mb-16">
        <Eyebrow>A look inside</Eyebrow>
        <h2 className="font-heading text-4xl sm:text-5xl tracking-tight leading-tight font-medium text-gray-900">
          Designed to feel
          <br />
          like it was made for you.
        </h2>
      </FadeIn>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-start" data-testid="screenshots-grid">
        <FadeIn delay={0} className="md:mt-12">
          <PhoneFrame>
            <DarkAssessment />
          </PhoneFrame>
          <p className="mt-4 text-center text-sm text-gray-500">The assessment — calm, dark, focused</p>
        </FadeIn>
        <FadeIn delay={0.15}>
          <PhoneFrame>
            <ProfileCard />
          </PhoneFrame>
          <p className="mt-4 text-center text-sm text-gray-500">Your Compass profile, always evolving</p>
        </FadeIn>
        <FadeIn delay={0.3} className="md:mt-12">
          <PhoneFrame>
            <KaiChat />
          </PhoneFrame>
          <p className="mt-4 text-center text-sm text-gray-500">Kai, checking in like a real mentor</p>
        </FadeIn>
      </div>

      <FadeIn delay={0.2} className="mt-20 max-w-4xl mx-auto">
        <div className="rounded-[2rem] overflow-hidden border border-gray-100 shadow-[0_24px_80px_rgba(180,140,120,0.18)] grid grid-cols-1 sm:grid-cols-2">
          <img src={ILLUSTRATIONS.learning} alt="Books, videos and courses orbiting Kai" loading="lazy" className="w-full h-full object-cover min-h-[260px]" />
          <div className="bg-white p-8 sm:p-10 flex flex-col justify-center">
            <p className="text-xs uppercase tracking-[0.2em] text-indigo-500 font-semibold mb-3">Your learning journey</p>
            <h3 className="font-heading text-2xl font-medium text-gray-900 leading-snug">
              Every book, course and video — chosen because Kai knows how you learn.
            </h3>
            <p className="mt-4 text-gray-600 leading-relaxed">
              No endless lists. Just the next right thing, at the right moment.
            </p>
          </div>
        </div>
      </FadeIn>
    </Container>
  </section>
);

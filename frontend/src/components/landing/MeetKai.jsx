import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, GraduationCap, MapTrifold, UsersThree } from "@phosphor-icons/react";
import { KAI_AVATAR } from "../../lib/assets";
import { Container, Eyebrow, FadeIn } from "./Shared";

const conversations = {
  majors: {
    label: "Comparing majors",
    icon: MapTrifold,
    messages: [
      { from: "user", text: "I can't decide between computer science and industrial design. They feel so different." },
      { from: "kai", text: "They're less different for you than you'd think. Remember your Deep Dive? You love solving problems people can touch. Let me show you how each path gets you there — and where they overlap in human-computer interaction." },
      { from: "kai", card: { title: "CS vs. Industrial Design", lines: ["Overlap: HCI, product design, prototyping", "Your fit: 87% design thinking, 74% systems", "3 hybrid programs near you"] } },
    ],
  },
  plan: {
    label: "Action plans",
    icon: GraduationCap,
    messages: [
      { from: "user", text: "Okay, I want to seriously explore product design. Where do I start?" },
      { from: "kai", text: "Love this energy. I built you a 6-week starter plan — small steps, nothing overwhelming. We'll check in every Sunday." },
      { from: "kai", card: { title: "Your 6-week plan", lines: ["Week 1 · Watch: 'Design is storytelling'", "Week 2 · Read: The Design of Everyday Things", "Week 3 · Redesign one app screen you use daily"] } },
    ],
  },
  family: {
    label: "Family questions",
    icon: UsersThree,
    messages: [
      { from: "user", text: "My dad thinks design isn't a 'real career'. I don't know how to talk to him about it." },
      { from: "kai", text: "That conversation matters, and you don't have to have it alone. Here's what the path actually looks like — salaries, demand, real companies hiring. Want me to help you put it in words he'll connect with?" },
      { from: "kai", card: { title: "Talking points for family", lines: ["Design roles grew 23% in the region", "Median salary above engineering avg by year 5", "Companies hiring: airlines, banks, ministries"] } },
    ],
  },
  resources: {
    label: "Learning resources",
    icon: BookOpen,
    messages: [
      { from: "user", text: "Got a free weekend. Anything I should dive into?" },
      { from: "kai", text: "Perfect timing — you finished the storytelling module last week, so you're ready for this. Picked these because you learn best by doing:" },
      { from: "kai", card: { title: "Picked for you", lines: ["Course · Intro to Figma (4 hrs, hands-on)", "Video · How Duolingo designs delight", "Book · Creative Confidence — ch. 3 first"] } },
    ],
  },
};

const Bubble = ({ m, i }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.15 + i * 0.18, type: "spring", stiffness: 120, damping: 18 }}
    className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
  >
    {m.card ? (
      <div className="bg-white border border-indigo-100 rounded-3xl rounded-tl-sm px-6 py-5 shadow-sm max-w-[85%]">
        <p className="text-sm font-semibold text-indigo-600 mb-2">{m.card.title}</p>
        <ul className="space-y-1.5">
          {m.card.lines.map((l) => (
            <li key={l} className="text-sm text-gray-600 flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-rose-300 shrink-0" />
              {l}
            </li>
          ))}
        </ul>
      </div>
    ) : m.from === "kai" ? (
      <div className="bg-indigo-50 text-gray-900 rounded-3xl rounded-tl-sm px-6 py-4 shadow-sm max-w-[85%]">
        <p className="text-[15px] leading-relaxed">{m.text}</p>
      </div>
    ) : (
      <div className="bg-gray-900 text-white rounded-3xl rounded-tr-sm px-6 py-4 shadow-sm max-w-[80%]">
        <p className="text-[15px] leading-relaxed">{m.text}</p>
      </div>
    )}
  </motion.div>
);

export const MeetKai = () => {
  const [active, setActive] = useState("majors");
  const convo = conversations[active];

  return (
    <section id="meet-kai" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-indigo-50/40 to-transparent" />
      <Container>
        <FadeIn className="max-w-2xl mx-auto text-center">
          <Eyebrow>Meet Kai</Eyebrow>
          <h2 className="font-heading text-4xl sm:text-5xl tracking-tight leading-tight font-medium text-gray-900">
            Not a chatbot.
            <br />A guide who knows you.
          </h2>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Kai remembers your story — every strength, every doubt, every dream you've shared.
            So every answer she gives is really about <em>you</em>.
          </p>
        </FadeIn>

        <FadeIn delay={0.15} className="mt-14 max-w-2xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {Object.entries(conversations).map(([key, c]) => {
              const Icon = c.icon;
              return (
                <button
                  key={key}
                  onClick={() => setActive(key)}
                  data-testid={`kai-tab-${key}`}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    active === key
                      ? "bg-gray-900 text-white shadow-lg shadow-gray-900/15"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <Icon size={16} weight="duotone" />
                  {c.label}
                </button>
              );
            })}
          </div>

          <div
            data-testid="kai-chat-window"
            className="bg-white/70 backdrop-blur-xl border border-white/60 shadow-[0_24px_80px_rgba(99,102,241,0.12)] rounded-[2rem] p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 pb-5 border-b border-gray-100 mb-6">
              <img src={KAI_AVATAR} alt="Kai" className="w-10 h-10 rounded-full object-cover object-top bg-rose-100 shadow-md" />
              <div>
                <p className="font-semibold text-gray-900 text-sm">Kai</p>
                <p className="text-xs text-emerald-500 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Remembers 8 months of your journey
                </p>
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4 min-h-[320px]">
                {convo.messages.map((m, i) => (
                  <Bubble key={i} m={m} i={i} />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeIn>
      </Container>
    </section>
  );
};

import { motion } from "framer-motion";
import { ILLUSTRATIONS } from "../../lib/assets";
import { Container, Eyebrow, FadeIn } from "./Shared";

const steps = [
  {
    img: ILLUSTRATIONS.discover,
    alt: "Kai holding a glowing mirror reflecting constellations — self discovery",
    step: "01",
    title: "Discover yourself",
    body: "A conversation, not a quiz. Kai listens to how you think, what excites you, and what you quietly care about.",
    tint: "hover:bg-gradient-to-br hover:from-white hover:to-rose-50/60",
  },
  {
    img: ILLUSTRATIONS.compass,
    alt: "Kai smiling beside a soft pastel compass",
    step: "02",
    title: "Understand your strengths",
    body: "Your Compass turns everything Kai learned into a living picture of you — motivations, strengths, and the ways you love to learn.",
    tint: "hover:bg-gradient-to-br hover:from-white hover:to-indigo-50/60",
  },
  {
    img: ILLUSTRATIONS.grow,
    alt: "Kai watering a growing path — mentorship and growth",
    step: "03",
    title: "Grow with Kai",
    body: "This is where it really begins. Kai remembers you, checks in, and guides you through majors, plans and possibilities for months.",
    tint: "hover:bg-gradient-to-br hover:from-white hover:to-amber-50/60",
  },
];

export const HowItWorks = () => (
  <section id="how-it-works" className="py-24 md:py-32">
    <Container>
      <FadeIn className="max-w-2xl">
        <Eyebrow>How it works</Eyebrow>
        <h2 className="font-heading text-4xl sm:text-5xl tracking-tight leading-tight font-medium text-gray-900">
          Three steps.
          <br />
          One lifelong direction.
        </h2>
      </FadeIn>

      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {steps.map((s, i) => (
          <FadeIn key={s.step} delay={i * 0.12}>
            <motion.article
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              data-testid={`how-card-${i + 1}`}
              className={`h-full bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-500 overflow-hidden ${s.tint}`}
            >
              <div className="p-4 pb-0">
                <img src={s.img} alt={s.alt} loading="lazy" className="w-full aspect-square object-cover rounded-[1.6rem]" />
              </div>
              <div className="p-8">
                <span className="text-xs font-semibold tracking-[0.2em] text-gray-300">{s.step}</span>
                <h3 className="mt-2 font-heading text-2xl font-medium text-gray-900">{s.title}</h3>
                <p className="mt-3 text-gray-600 leading-relaxed">{s.body}</p>
              </div>
            </motion.article>
          </FadeIn>
        ))}
      </div>
    </Container>
  </section>
);

import { motion } from "framer-motion";
import {
  ChatsCircle, Compass, Brain, ClockCounterClockwise, ListChecks, BookOpen,
  MonitorPlay, FilmSlate, Buildings, Scales, UsersThree, TrendUp,
} from "@phosphor-icons/react";
import { Container, Eyebrow, FadeIn } from "./Shared";

const features = [
  { icon: ChatsCircle, title: "AI Assessment", desc: "A conversation that actually listens", color: "text-rose-400" },
  { icon: Compass, title: "Career Compass", desc: "Your strengths, beautifully mapped", color: "text-indigo-500" },
  { icon: Brain, title: "AI Coach", desc: "Kai, always in your corner", color: "text-purple-500" },
  { icon: ClockCounterClockwise, title: "Memory", desc: "Every session builds on the last", color: "text-amber-500" },
  { icon: ListChecks, title: "Personal Plans", desc: "Small steps toward big futures", color: "text-emerald-500" },
  { icon: BookOpen, title: "Books", desc: "Reads chosen for how you think", color: "text-rose-400" },
  { icon: MonitorPlay, title: "Courses", desc: "Learn by doing, at your pace", color: "text-indigo-500" },
  { icon: FilmSlate, title: "Videos", desc: "Short, real, worth your time", color: "text-purple-500" },
  { icon: Buildings, title: "Universities", desc: "Programs that fit your path", color: "text-amber-500" },
  { icon: Scales, title: "Career Comparison", desc: "See paths side by side, clearly", color: "text-emerald-500" },
  { icon: UsersThree, title: "Family Coaching", desc: "Help them understand your dream", color: "text-rose-400" },
  { icon: TrendUp, title: "Learning Journey", desc: "Watch yourself grow over months", color: "text-indigo-500" },
];

export const Features = () => (
  <section className="py-24 md:py-32 relative overflow-hidden">
    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-rose-50/30 to-transparent" />
    <Container>
      <FadeIn className="max-w-2xl">
        <Eyebrow>Everything you need</Eyebrow>
        <h2 className="font-heading text-4xl sm:text-5xl tracking-tight leading-tight font-medium text-gray-900">
          One companion.
          <br />
          Every tool that matters.
        </h2>
      </FadeIn>

      <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {features.map((f, i) => {
          const Icon = f.icon;
          return (
            <FadeIn key={f.title} delay={(i % 4) * 0.08}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 250, damping: 20 }}
                data-testid={`feature-card-${i + 1}`}
                className="h-full bg-white rounded-[1.5rem] border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-500 p-6"
              >
                <Icon size={30} weight="duotone" className={f.color} />
                <h3 className="mt-4 font-heading font-medium text-gray-900">{f.title}</h3>
                <p className="mt-1.5 text-sm text-gray-500 leading-relaxed">{f.desc}</p>
              </motion.div>
            </FadeIn>
          );
        })}
      </div>
    </Container>
  </section>
);

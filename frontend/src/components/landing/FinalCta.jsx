import { motion } from "framer-motion";
import { Container, FadeIn } from "./Shared";

export const FinalCta = () => (
  <section id="final-cta" className="py-24 md:py-32">
    <Container>
      <FadeIn>
        <div className="relative overflow-hidden rounded-[3rem] px-8 py-20 sm:px-16 sm:py-28 text-center bg-gray-900">
          <motion.div
            animate={{ x: [0, 60, -40, 0], y: [0, -40, 30, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-gradient-to-tr from-rose-500/40 to-orange-400/30 blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -50, 40, 0], y: [0, 30, -40, 0] }}
            transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-gradient-to-tr from-indigo-500/40 to-purple-400/30 blur-3xl"
          />

          <div className="relative">
            <motion.span
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex w-16 h-16 rounded-full bg-gradient-to-tr from-rose-400 via-orange-300 to-indigo-300 shadow-2xl shadow-rose-500/30 items-center justify-center mb-10"
            >
              <span className="w-4 h-4 rounded-full bg-white" />
            </motion.span>

            <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] font-medium text-white">
              Ready to discover
              <br />
              who you're becoming?
            </h2>
            <p className="mt-6 text-lg text-gray-300 max-w-md mx-auto leading-relaxed">
              Twenty minutes with Kai. A direction that lasts years.
            </p>
            <div className="mt-10">
              <a
                href="#top"
                data-testid="final-cta-start"
                className="inline-flex rounded-full bg-white text-gray-900 px-10 py-4 font-medium hover:scale-105 transition-transform shadow-2xl shadow-white/10"
              >
                Start your Compass
              </a>
            </div>
            <p className="mt-6 text-sm text-gray-500">Free to begin. No credit card. Just curiosity.</p>
          </div>
        </div>
      </FadeIn>
    </Container>
  </section>
);

export const Footer = () => (
  <footer className="pb-12 pt-4" data-testid="footer">
    <Container>
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-gray-100 pt-10">
        <div className="flex items-center gap-2.5">
          <span className="w-7 h-7 rounded-full bg-gradient-to-tr from-rose-400 via-orange-300 to-indigo-300 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight text-gray-900">Tareeq</span>
        </div>
        <p className="text-sm text-gray-400 text-center">
          Helping young people discover who they're becoming.
        </p>
        <p className="text-sm text-gray-400">© {new Date().getFullYear()} Tareeq</p>
      </div>
    </Container>
  </footer>
);

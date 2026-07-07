import "@/App.css";
import { Nav } from "./components/landing/Nav";
import { Hero } from "./components/landing/Hero";
import { HowItWorks } from "./components/landing/HowItWorks";
import { MeetKai } from "./components/landing/MeetKai";
import { Journey } from "./components/landing/Journey";
import { Comparison } from "./components/landing/Comparison";
import { Features } from "./components/landing/Features";
import { Screenshots } from "./components/landing/Screenshots";
import { Testimonials } from "./components/landing/Testimonials";
import { Faq } from "./components/landing/Faq";
import { FinalCta, Footer } from "./components/landing/FinalCta";

function App() {
  return (
    <main className="bg-[#FDFCF9] text-gray-900 font-body antialiased overflow-x-hidden">
      <Nav />
      <Hero />
      <HowItWorks />
      <MeetKai />
      <Journey />
      <Comparison />
      <Features />
      <Screenshots />
      <Testimonials />
      <Faq />
      <FinalCta />
      <Footer />
    </main>
  );
}

export default App;

import { motion, useScroll, useSpring } from "framer-motion";
import Hero from "./components/sections/Hero";
import TechStack from "./components/sections/TechStack";
// import About from "./components/sections/About";
// import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Footer from "./components/sections/Footer";
import RayLight from "./components/RayLight";

export default function App() {
  const { scrollYProgress } = useScroll();
  
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-white transition-colors duration-300">
      {/* Top Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[3px] bg-violet-400 origin-left z-[100]"
        style={{ scaleX }}
      />

      {/* Ambient RayLight Background Blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <RayLight
          className="h-[267px] w-[1192px] -rotate-[20deg] opacity-40 -top-[252px] left-[100px]"
        />
        <RayLight
          className="h-[276px] w-[1192px] -rotate-[32deg] opacity-25 -top-[200px] left-[240px]"
        />
        <RayLight
          className="h-[388px] w-[1758px] rotate-[40deg] opacity-80 -left-[200px] -top-[440px]"
        />
        <RayLight
          className="h-[492px] w-[1192px] -rotate-[32deg] opacity-75 -top-[280px] left-[960px]"
        />
      </div>

      {/* Main Content Area: Stacked Sections */}
      <main className="relative z-[1] mx-auto max-w-4xl px-6 flex flex-col">
        <Hero />
        <TechStack />
        <Projects />
        <Footer />
      </main>
    </div>
  );
}


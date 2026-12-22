import Hero from "../components/sections/Hero";
import AboutStatement from "../components/sections/AboutStatement";
import SelectedWork from "../components/sections/SelectedWork";
import NowSection from "../components/sections/NowSection";
import StackSection from "../components/sections/StackSection";
import ContactSection from "../components/layout/ContactSection";
import Footer from "../components/layout/Footer";
import { usePageTitle } from "../hooks/usePageTitle";

export default function Home() {
  usePageTitle("Sushil Thakare — Software Engineer");

  return (
    <>
      <main id="main" tabIndex={-1}>
        <Hero />
        <AboutStatement />
        <SelectedWork />
        <NowSection />
        <StackSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}

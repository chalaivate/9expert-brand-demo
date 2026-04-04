import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ColorPalette from "@/components/ColorPalette";
import TypographySection from "@/components/TypographySection";
import UIComponents from "@/components/UIComponents";
import LiveExamples from "@/components/LiveExamples";
import Reviews from "@/components/Reviews";
import StatsSection from "@/components/StatsSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ColorPalette />
        <TypographySection />
        <UIComponents />
        <LiveExamples />
        <Reviews />
        <StatsSection />
      </main>
      <Footer />
    </>
  );
}

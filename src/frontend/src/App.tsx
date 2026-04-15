import { Layout } from "@/components/Layout";
import { AboutSection } from "@/pages/sections/AboutSection";
import { AcademySection } from "@/pages/sections/AcademySection";
import { BookingSection } from "@/pages/sections/BookingSection";
import { CoachesSection } from "@/pages/sections/CoachesSection";
import { ContactSection } from "@/pages/sections/ContactSection";
import { FacilitiesSection } from "@/pages/sections/FacilitiesSection";
import { HeroSection } from "@/pages/sections/HeroSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <FacilitiesSection />
      <CoachesSection />
      <AcademySection />
      <BookingSection />
      <ContactSection />
    </Layout>
  );
}

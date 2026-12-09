import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { WeeklyLineup } from "@/components/WeeklyLineup";
import { InteractiveMenu } from "@/components/InteractiveMenu";
import { SignatureDrinks } from "@/components/SignatureDrinks";
import { Experience } from "@/components/Experience";
import { ReservationSection } from "@/components/ReservationSection";
import { Footer } from "@/components/Footer";
import { MenuDrawer } from "@/components/MenuDrawer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <WeeklyLineup />
        <InteractiveMenu />
        <SignatureDrinks />
        <Experience />
        <ReservationSection />
      </main>
      <Footer />
      <MenuDrawer />
      <WhatsAppFloat />
    </>
  );
}

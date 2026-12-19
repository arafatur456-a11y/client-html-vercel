import AboutShatt from "@/components/AboutShatt";
import AboutWasm from "@/components/AboutWasm";
import BookingForm from "@/components/BookingForm";
import { BookingProvider } from "@/components/BookingContext";
import Features from "@/components/Features";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Guarantees from "@/components/Guarantees";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Plans from "@/components/Plans";
import Units from "@/components/Units";

export default function Home() {
  return (
    <div className="page" dir="rtl" lang="ar">
      <Header />
      <BookingProvider>
        <main id="top">
          <Hero />
          <AboutShatt />
          <Features />
          <Guarantees />
          <Plans />
          <Units />
          <Location />
          <Gallery />
          <AboutWasm />
          <BookingForm />
        </main>
      </BookingProvider>
      <Footer />
    </div>
  );
}

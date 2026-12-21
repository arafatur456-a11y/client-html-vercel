import HomeHero from "@/components/HomeHero";
import SearchBar from "@/components/SearchBar";
import Stats from "@/components/Stats";
import ProjectMap from "@/components/ProjectMap";
import About from "@/components/About";
import LayoutsTeaser from "@/components/LayoutsTeaser";
import Process from "@/components/Process";
import AppPromo from "@/components/AppPromo";
import Testimonials from "@/components/Testimonials";
import Articles from "@/components/Articles";
import LeadBanner from "@/components/LeadBanner";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <HomeHero />
      <SearchBar />
      <Stats />
      <ProjectMap />
      <About />
      <LayoutsTeaser />
      <Process />
      <AppPromo />
      <Testimonials />
      <Articles />
      <LeadBanner />
      <Faq />
      <Contact />
    </>
  );
}

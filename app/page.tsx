import LuxHero from "@/components/LuxHero";
import AboutSection from "./about/about";
import ServicesSection from "./services/page";
import WaveFooter from "@/components/Footer";
import WhyChooseSection from "./pref/page";
import LocationSection from "./location/page";
import PricingSection from "./subs/page";
export default function Home() {
  return (
    <>
   
       <section id="hero"><LuxHero /></section>
      <section id="about"><AboutSection /></section>
      <section id="services"><ServicesSection /></section>
      <section id="why"><WhyChooseSection /></section>
      <section id="pricing"><PricingSection /></section>
      <section id="location"><LocationSection /></section>
      <WaveFooter />
    </>
  );
}

import AboutUs1 from "@/components/mvpblocks/about-us-1";
import ContactUs1 from "@/components/mvpblocks/contact-us-1";
import CTA2 from "@/components/mvpblocks/cta-2";
import GradientHero from "@/components/mvpblocks/gradient-hero";
import Header2 from "@/components/mvpblocks/header-2";
import MinimalHero from "@/components/mvpblocks/minimal-hero";
import PricingTwo from "@/components/mvpblocks/pricing-2";
import WaitlistPage from "@/components/mvpblocks/waitlist";

export default function Home() {
  return (
    <main className="">
      <Header2 />
      <MinimalHero />
      <AboutUs1 />
      <GradientHero />
      <PricingTwo />
      <ContactUs1 />
      <div className="flex justify-center py-20">
        <CTA2 />
      </div>
      <WaitlistPage />
    </main>
  );
}

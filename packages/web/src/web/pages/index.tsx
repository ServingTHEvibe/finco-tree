import Nav from "../components/Nav";
import EmergencyBar from "../components/EmergencyBar";
import Services from "../components/Services";
import QuoteEstimator from "../components/QuoteEstimator";
import StumpSection from "../components/StumpSection";
import FirewoodSection from "../components/FirewoodSection";
import Gallery from "../components/Gallery";
import ServiceArea from "../components/ServiceArea";
import Testimonials from "../components/Testimonials";
import Stats from "../components/Stats";
import FinalCTA from "../components/FinalCTA";
import MobileSticky from "../components/MobileSticky";
import VideoHero from "../components/VideoHero";

export default function IndexPage() {
  return (
    <div style={{ background: "var(--forest-deep)" }}>
      <Nav />

      {/* Cinematic scroll-scrubbed hero */}
      <VideoHero />

      {/* Emergency Bar */}
      <EmergencyBar />

      {/* Stats */}
      <Stats />

      {/* Services Bento Grid */}
      <Services />

      {/* Quote Estimator */}
      <QuoteEstimator />

      {/* Stump Section */}
      <StumpSection />

      {/* Firewood */}
      <FirewoodSection />

      {/* Gallery */}
      <Gallery />

      {/* Service Area */}
      <ServiceArea />

      {/* Testimonials */}
      <Testimonials />

      {/* Final CTA + Footer */}
      <FinalCTA />

      {/* Mobile sticky */}
      <MobileSticky />
    </div>
  );
}

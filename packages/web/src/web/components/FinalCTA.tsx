import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Upload, TreePine, Star, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function FinalCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const content = sectionRef.current.querySelector(".cta-content");
    if (content) {
      gsap.fromTo(
        content,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  return (
    <>
      <section
        ref={sectionRef}
        className="relative py-32 overflow-hidden"
        style={{ background: "var(--forest-deep)" }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/oak-tree.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.12,
          }}
        />
        {/* Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(ellipse at center, rgba(22,43,28,0.3) 0%, rgba(8,22,11,0.95) 70%)",
          }}
        />

        {/* Big text background */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none"
          aria-hidden
        >
          <span
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(6rem, 18vw, 16rem)",
              fontWeight: 900,
              color: "rgba(45,106,63,0.04)",
              textTransform: "uppercase",
              letterSpacing: "-0.04em",
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            FINCO
          </span>
        </div>

        <div className="relative max-w-4xl mx-auto px-6 text-center cta-content">
          <div className="flex justify-center mb-6">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center"
              style={{ background: "var(--green-accent)" }}
            >
              <TreePine size={32} color="white" />
            </div>
          </div>

          <h2
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(3rem, 9vw, 7rem)",
              fontWeight: 900,
              color: "var(--off-white)",
              lineHeight: 1.0,
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Let's Get Your<br />
            <span className="text-gold">Yard Handled.</span>
          </h2>
          <p
            style={{
              color: "var(--storm-light)",
              fontSize: "1.1rem",
              lineHeight: 1.75,
              maxWidth: "500px",
              margin: "0 auto 2.5rem",
            }}
          >
            Upload photos, describe the job, and get a fast estimate from a real Ames-area tree service team. No middlemen. No delays.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a href="#quote" className="btn-primary" style={{ fontSize: "1rem", padding: "1rem 2.5rem" }}>
              <Upload size={18} />
              Upload Tree Photos
            </a>
            <a href="#quote" className="btn-secondary" style={{ fontSize: "1rem", padding: "1rem 2.5rem" }}>
              Get Fast Quote
            </a>
          </div>

          {/* Trust row */}
          <div className="flex flex-wrap items-center justify-center gap-6 opacity-60">
            <div className="flex items-center gap-2">
              <Star size={14} fill="var(--sawdust-gold)" style={{ color: "var(--sawdust-gold)" }} />
              <span style={{ fontSize: "0.85rem", color: "var(--off-white)", fontFamily: "Barlow Semi Condensed, sans-serif" }}>
                200+ 5-star reviews
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={14} style={{ color: "var(--green-bright)" }} />
              <span style={{ fontSize: "0.85rem", color: "var(--off-white)", fontFamily: "Barlow Semi Condensed, sans-serif" }}>
                Kelley & Ames, Iowa
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} style={{ color: "var(--sawdust-gold)" }} />
              <span style={{ fontSize: "0.85rem", color: "var(--off-white)", fontFamily: "Barlow Semi Condensed, sans-serif" }}>
                (515) 123-4567
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-12"
        style={{ background: "#050d07", borderTop: "1px solid rgba(45,106,63,0.15)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-10">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-9 h-9 rounded flex items-center justify-center"
                  style={{ background: "var(--green-accent)" }}
                >
                  <TreePine size={20} color="white" />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "Barlow Condensed, sans-serif",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "var(--off-white)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    Finco Tree & Wood Service
                  </div>
                  <div
                    style={{
                      fontSize: "0.65rem",
                      color: "var(--sawdust-gold)",
                      fontFamily: "Barlow Semi Condensed, sans-serif",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                    }}
                  >
                    Kelley, Iowa — Est. 2009
                  </div>
                </div>
              </div>
              <p style={{ color: "var(--storm-light)", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: "300px" }}>
                Professional tree trimming, stump grinding, firewood delivery, and emergency tree services for the Ames metro area and all of Story County.
              </p>
            </div>

            {/* Services */}
            <div>
              <div
                style={{
                  fontFamily: "Barlow Semi Condensed, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--storm-light)",
                  marginBottom: "1rem",
                }}
              >
                Services
              </div>
              <ul className="flex flex-col gap-2">
                {["Tree Trimming", "Stump Grinding", "Tree Removal", "Firewood Delivery", "Storm Emergency", "Land Clearing"].map((s) => (
                  <li key={s}>
                    <a
                      href="#services"
                      style={{
                        color: "rgba(245,240,232,0.5)",
                        fontSize: "0.875rem",
                        textDecoration: "none",
                        fontFamily: "Inter, sans-serif",
                        transition: "color 0.2s",
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--off-white)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(245,240,232,0.5)")}
                    >
                      {s}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <div
                style={{
                  fontFamily: "Barlow Semi Condensed, sans-serif",
                  fontWeight: 700,
                  fontSize: "0.75rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "var(--storm-light)",
                  marginBottom: "1rem",
                }}
              >
                Contact
              </div>
              <ul className="flex flex-col gap-3">
                <li>
                  <a href="tel:+15151234567" style={{ color: "var(--sawdust-gold)", fontSize: "1.1rem", fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, textDecoration: "none" }}>
                    (515) 123-4567
                  </a>
                </li>
                <li style={{ color: "rgba(245,240,232,0.5)", fontSize: "0.875rem" }}>
                  info@fincotree.com
                </li>
                <li style={{ color: "rgba(245,240,232,0.5)", fontSize: "0.875rem" }}>
                  Kelley, IA 50134<br />
                  Serving Story County & Ames Metro
                </li>
                <li style={{ color: "rgba(245,240,232,0.4)", fontSize: "0.8rem" }}>
                  Mon–Sat: 7am – 7pm<br />
                  Emergency: 24/7
                </li>
              </ul>
            </div>
          </div>

          <div
            className="flex flex-col sm:flex-row items-center justify-between pt-6 gap-4"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.75rem" }}>
              © {new Date().getFullYear()} Finco Tree and Wood Service. All rights reserved.
            </p>
            <div className="flex gap-4">
              {["Privacy", "Terms", "Sitemap"].map((l) => (
                <a
                  key={l}
                  href="#"
                  style={{ color: "rgba(255,255,255,0.25)", fontSize: "0.75rem", textDecoration: "none" }}
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

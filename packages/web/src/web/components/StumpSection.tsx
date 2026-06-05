import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Assessment",
    desc: "We evaluate the stump — size, root spread, soil conditions, and obstacles. One visit, full picture.",
  },
  {
    num: "02",
    title: "Grinding",
    desc: "Industrial grinder removes the stump and major roots to 12\" below grade. Clean cut, no mess.",
  },
  {
    num: "03",
    title: "Cleanup",
    desc: "Wood chips removed or spread over the site. Area raked, ready for grass seed or landscaping.",
  },
  {
    num: "04",
    title: "Done",
    desc: "No trace left. Plant, build, or just reclaim your yard. Most jobs finished in under 2 hours.",
  },
];

export default function StumpSection() {
  const lineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!lineRef.current || !stepsRef.current) return;

    gsap.fromTo(
      lineRef.current,
      { scaleY: 0, transformOrigin: "top center" },
      {
        scaleY: 1,
        duration: 1,
        ease: "none",
        scrollTrigger: {
          trigger: stepsRef.current,
          start: "top 70%",
          end: "bottom 30%",
          scrub: true,
        },
      }
    );

    const cards = stepsRef.current.querySelectorAll(".step-card");
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  return (
    <section id="stump" className="py-24 relative" style={{ background: "var(--forest-dark)" }}>
      {/* Background image overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: "url(/stump-grinding.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.06,
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <div>
            <div className="section-divider" />
            <span className="service-badge mb-4">Professional Grinding</span>
            <h2
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
                fontWeight: 900,
                color: "var(--off-white)",
                lineHeight: 1.05,
                textTransform: "uppercase",
                marginBottom: "1.5rem",
              }}
            >
              Stump Grinding.<br />
              <span className="text-gold">Done Right.</span>
            </h2>
            <p style={{ color: "var(--storm-light)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem" }}>
              Stumps are trip hazards, pest magnets, and an eyesore. Our industrial grinders eliminate them completely — not just surface level. We go 12 inches down, clean up the chips, and leave your yard ready for whatever comes next.
            </p>
            <ul className="flex flex-col gap-3 mb-8">
              {[
                "Any stump, any size",
                "12\" below grade grinding",
                "Root system grinding available",
                "Full chip cleanup included",
                "Same-day service available",
                "Insured & licensed",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={16} style={{ color: "var(--green-bright)", flexShrink: 0 }} />
                  <span style={{ color: "var(--off-white)", fontSize: "0.9rem", fontFamily: "Barlow Semi Condensed, sans-serif", fontWeight: 500 }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <a href="#quote" className="btn-primary">
              Get Stump Quote
            </a>
          </div>

          {/* Right: Step process */}
          <div className="relative" ref={stepsRef}>
            {/* Vertical line */}
            <div
              className="absolute left-7 top-0 bottom-0 w-px"
              style={{ background: "rgba(212,168,83,0.15)" }}
            >
              <div
                ref={lineRef}
                className="absolute inset-0"
                style={{ background: "linear-gradient(to bottom, var(--sawdust-gold), var(--green-accent))", transformOrigin: "top" }}
              />
            </div>

            <div className="flex flex-col gap-6">
              {steps.map((step) => (
                <div key={step.num} className="step-card flex items-start gap-6 pl-2">
                  <div
                    className="flex items-center justify-center rounded-full flex-shrink-0 relative z-10"
                    style={{
                      width: "56px",
                      height: "56px",
                      background: "var(--forest-mid)",
                      border: "2px solid rgba(212,168,83,0.4)",
                      fontFamily: "Barlow Condensed, sans-serif",
                      fontSize: "1rem",
                      fontWeight: 800,
                      color: "var(--sawdust-gold)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    {step.num}
                  </div>
                  <div className="pt-2">
                    <h4
                      style={{
                        fontFamily: "Barlow Condensed, sans-serif",
                        fontSize: "1.3rem",
                        fontWeight: 800,
                        color: "var(--off-white)",
                        textTransform: "uppercase",
                        marginBottom: "0.4rem",
                      }}
                    >
                      {step.title}
                    </h4>
                    <p style={{ color: "var(--storm-light)", fontSize: "0.875rem", lineHeight: 1.65 }}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

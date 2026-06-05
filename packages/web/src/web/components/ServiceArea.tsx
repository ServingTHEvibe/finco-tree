import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin, Clock } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const cities = [
  { name: "Ames", x: 50, y: 50, primary: true },
  { name: "Kelley", x: 36, y: 44, primary: true },
  { name: "Nevada", x: 65, y: 54, primary: false },
  { name: "Story City", x: 42, y: 24, primary: false },
  { name: "Huxley", x: 60, y: 68, primary: false },
  { name: "Gilbert", x: 55, y: 38, primary: false },
  { name: "Cambridge", x: 56, y: 72, primary: false },
  { name: "Slater", x: 48, y: 64, primary: false },
  { name: "Roland", x: 44, y: 34, primary: false },
  { name: "Boone", x: 24, y: 46, primary: false },
  { name: "Ankeny", x: 62, y: 82, primary: false },
];

export default function ServiceArea() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const dots = sectionRef.current.querySelectorAll(".map-dot");
    dots.forEach((dot, i) => {
      gsap.fromTo(
        dot,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          delay: i * 0.08,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });

    gsap.fromTo(
      sectionRef.current.querySelector(".map-area-circle"),
      { scale: 0.5, opacity: 0 },
      {
        scale: 1,
        opacity: 0.15,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section id="area" className="py-24 relative" style={{ background: "var(--forest-dark)" }} ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Map visual */}
          <div className="relative">
            <div
              className="relative w-full aspect-square max-w-md mx-auto rounded-xl overflow-hidden"
              style={{
                background: "rgba(22,43,28,0.6)",
                border: "1px solid rgba(45,106,63,0.25)",
              }}
            >
              {/* Subtle grid */}
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(45,106,63,0.08) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(45,106,63,0.08) 1px, transparent 1px)
                  `,
                  backgroundSize: "40px 40px",
                }}
              />

              {/* Service radius circle */}
              <div
                className="map-area-circle absolute rounded-full"
                style={{
                  width: "65%",
                  height: "65%",
                  left: "17.5%",
                  top: "17.5%",
                  background: "radial-gradient(circle, rgba(45,106,63,0.3) 0%, rgba(45,106,63,0) 70%)",
                  border: "1px dashed rgba(45,106,63,0.4)",
                }}
              />

              {/* City dots */}
              {cities.map((city) => (
                <div
                  key={city.name}
                  className="map-dot absolute group"
                  style={{
                    left: `${city.x}%`,
                    top: `${city.y}%`,
                    transform: "translate(-50%, -50%)",
                    zIndex: city.primary ? 10 : 5,
                  }}
                >
                  <div
                    className="relative flex items-center justify-center"
                    style={{
                      width: city.primary ? "20px" : "12px",
                      height: city.primary ? "20px" : "12px",
                    }}
                  >
                    {/* Pulse ring for primary */}
                    {city.primary && (
                      <div
                        className="absolute inset-0 rounded-full animate-ping"
                        style={{
                          background: "var(--sawdust-gold)",
                          opacity: 0.3,
                          animationDuration: "2s",
                        }}
                      />
                    )}
                    <div
                      className="rounded-full"
                      style={{
                        width: city.primary ? "14px" : "8px",
                        height: city.primary ? "14px" : "8px",
                        background: city.primary ? "var(--sawdust-gold)" : "var(--green-bright)",
                        boxShadow: city.primary ? "0 0 12px rgba(212,168,83,0.6)" : "0 0 6px rgba(61,139,80,0.4)",
                      }}
                    />
                  </div>
                  <div
                    className="absolute left-1/2 -translate-x-1/2 mt-1 whitespace-nowrap px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                    style={{
                      top: "100%",
                      background: "rgba(8,22,11,0.9)",
                      border: "1px solid rgba(212,168,83,0.3)",
                      fontFamily: "Barlow Semi Condensed, sans-serif",
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      color: city.primary ? "var(--sawdust-gold)" : "var(--off-white)",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {city.name}
                  </div>
                  <div
                    className="absolute left-1/2 -translate-x-1/2 mt-1"
                    style={{
                      top: "100%",
                      fontFamily: "Barlow Semi Condensed, sans-serif",
                      fontSize: city.primary ? "0.65rem" : "0.6rem",
                      fontWeight: city.primary ? 700 : 500,
                      color: city.primary ? "var(--sawdust-gold)" : "rgba(245,240,232,0.5)",
                      whiteSpace: "nowrap",
                      pointerEvents: "none",
                    }}
                  >
                    {city.name}
                  </div>
                </div>
              ))}

              {/* Compass */}
              <div
                className="absolute bottom-4 right-4"
                style={{
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "rgba(245,240,232,0.3)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Story County, IA
              </div>
            </div>
          </div>

          {/* Right: Copy */}
          <div>
            <div className="section-divider" />
            <span className="service-badge mb-4">
              <MapPin size={12} />
              Service Coverage
            </span>
            <h2
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                fontWeight: 900,
                color: "var(--off-white)",
                lineHeight: 1.05,
                textTransform: "uppercase",
                marginBottom: "1rem",
              }}
            >
              Based in Kelley.<br />
              <span className="text-gold">Serving All of Ames.</span>
            </h2>
            <p style={{ color: "var(--storm-light)", fontSize: "1rem", lineHeight: 1.8, marginBottom: "2rem" }}>
              We're a local operation out of Kelley, Iowa — right in the heart of Story County. We cover the entire Ames metro area, plus surrounding communities across a 30-mile radius.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-8">
              {cities.map((city) => (
                <div key={city.name} className="flex items-center gap-2">
                  <MapPin
                    size={12}
                    style={{ color: city.primary ? "var(--sawdust-gold)" : "var(--green-bright)", flexShrink: 0 }}
                  />
                  <span
                    style={{
                      fontFamily: "Barlow Semi Condensed, sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: city.primary ? 700 : 500,
                      color: city.primary ? "var(--off-white)" : "var(--storm-light)",
                    }}
                  >
                    {city.name}
                    {city.primary && " ★"}
                  </span>
                </div>
              ))}
            </div>

            <div
              className="flex items-start gap-3 p-4 rounded mb-6"
              style={{ background: "rgba(231,76,60,0.08)", border: "1px solid rgba(231,76,60,0.25)" }}
            >
              <Clock size={18} style={{ color: "var(--danger-bright)", flexShrink: 0, marginTop: "2px" }} />
              <div>
                <div
                  style={{
                    fontFamily: "Barlow Condensed, sans-serif",
                    fontSize: "1rem",
                    fontWeight: 700,
                    color: "var(--off-white)",
                    textTransform: "uppercase",
                    letterSpacing: "0.04em",
                  }}
                >
                  24/7 Emergency Response
                </div>
                <p style={{ color: "var(--storm-light)", fontSize: "0.8rem", marginTop: "0.25rem" }}>
                  Storm damage, dangerous limbs, blocked driveways — we respond within 2–4 hours, any time of day.
                </p>
              </div>
            </div>

            <a href="tel:+15151234567" className="btn-primary mr-3">
              <MapPin size={16} />
              Call Our Local Team
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 500, suffix: "+", label: "Trees Trimmed", sub: "This year alone" },
  { value: 2, suffix: "hr", label: "Emergency Response", sub: "Average arrival time" },
  { value: 15, suffix: "yr", label: "Experience", sub: "In central Iowa" },
  { value: 100, suffix: "%", label: "Insured & Licensed", sub: "Iowa certified arborists" },
];

export default function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const counters = sectionRef.current.querySelectorAll(".stat-counter");
    counters.forEach((counter, i) => {
      const target = stats[i].value;
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target,
        duration: 2,
        ease: "power2.out",
        delay: i * 0.15,
        onUpdate: () => {
          counter.textContent = Math.round(obj.val).toString();
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reset",
        },
      });
    });
  }, []);

  return (
    <section
      className="py-16 relative"
      style={{ background: "var(--green-accent)" }}
      ref={sectionRef}
    >
      {/* Subtle texture */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, rgba(0,0,0,0.3) 0, rgba(0,0,0,0.3) 1px, transparent 0, transparent 50%)`,
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x divide-white/20">
          {stats.map((stat, i) => (
            <div key={i} className="text-center px-6">
              <div
                className="flex items-end justify-center gap-1 leading-none mb-1"
                style={{ fontFamily: "Barlow Condensed, sans-serif" }}
              >
                <span
                  className="stat-counter"
                  style={{
                    fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
                    fontWeight: 900,
                    color: "white",
                    lineHeight: 1,
                  }}
                >
                  0
                </span>
                <span
                  style={{
                    fontSize: "clamp(1.5rem, 3vw, 2.2rem)",
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.7)",
                    paddingBottom: "4px",
                  }}
                >
                  {stat.suffix}
                </span>
              </div>
              <div
                style={{
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontSize: "1rem",
                  fontWeight: 700,
                  color: "white",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: "0.2rem",
                }}
              >
                {stat.label}
              </div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.75rem" }}>{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

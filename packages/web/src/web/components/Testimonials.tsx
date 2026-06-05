import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { api } from "../lib/api";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const fallback = [
  { name: "Mike Hendricks", location: "Ames, IA", rating: 5, text: "Called Finco on a Sunday after a storm dropped a massive oak limb on my fence. They were out within 2 hours, had everything cleared by nightfall. Insane response time.", service: "Emergency Tree Removal" },
  { name: "Sarah Kowalski", location: "Nevada, IA", rating: 5, text: "Got three quotes, Finco was competitive and actually showed up on time. Did a beautiful job trimming our silver maple — looks like a different yard.", service: "Tree Trimming" },
  { name: "Dave Olson", location: "Story City, IA", rating: 5, text: "Had four stumps in the yard from a previous owner. Finco ground every one of them in half a day. Yard looks amazing.", service: "Stump Grinding" },
  { name: "Tom Fischer", location: "Huxley, IA", rating: 5, text: "Ordered a full cord of split firewood for winter. Delivered neatly stacked, exactly on time. Way better than the box stores.", service: "Firewood Delivery" },
  { name: "Rachel Bennett", location: "Gilbert, IA", rating: 5, text: "Finco trimmed a giant cottonwood that was hanging over our roof. Professional, fast, and left the yard cleaner than when they arrived.", service: "Tree Trimming" },
  { name: "Joe Marsh", location: "Ames, IA", rating: 5, text: "Used the photo upload feature to get a quote. Had a callback in under an hour with a solid estimate. Super easy process.", service: "Photo Estimate" },
];

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const { data } = useQuery({
    queryKey: ["testimonials"],
    queryFn: async () => (await api.testimonials.$get()).json(),
  });

  const items = (data?.testimonials?.length ? data.testimonials : fallback) as typeof fallback;

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll(".testi-card");
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, [items]);

  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "var(--forest-deep)" }}
      ref={sectionRef}
    >
      {/* Accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, var(--sawdust-gold), transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="section-divider" />
            <span className="service-badge mb-4">
              <Star size={12} />
              5-Star Reviews
            </span>
            <h2
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "clamp(2.5rem, 6vw, 4rem)",
                fontWeight: 900,
                color: "var(--off-white)",
                lineHeight: 1.05,
                textTransform: "uppercase",
              }}
            >
              What Ames<br />
              <span className="text-gold">Homeowners Say.</span>
            </h2>
          </div>
          <div className="text-right">
            <div
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "3.5rem",
                fontWeight: 900,
                color: "var(--sawdust-gold)",
                lineHeight: 1,
              }}
            >
              5.0
            </div>
            <div className="flex gap-1 justify-end mb-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="var(--sawdust-gold)" style={{ color: "var(--sawdust-gold)" }} />
              ))}
            </div>
            <div style={{ color: "var(--storm-light)", fontSize: "0.8rem" }}>200+ Google reviews</div>
          </div>
        </div>

        {/* Testimonial grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5" ref={trackRef}>
          {items.map((t, i) => (
            <div
              key={i}
              className="testi-card rounded-lg p-6 relative group transition-all duration-300 hover:-translate-y-1"
              style={{
                background: "rgba(22,43,28,0.5)",
                border: "1px solid rgba(45,106,63,0.2)",
              }}
            >
              {/* Quote icon */}
              <Quote
                size={28}
                style={{
                  color: "rgba(212,168,83,0.2)",
                  position: "absolute",
                  top: "1.25rem",
                  right: "1.25rem",
                }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} size={14} fill="var(--sawdust-gold)" style={{ color: "var(--sawdust-gold)" }} />
                ))}
              </div>

              {/* Text */}
              <p
                style={{
                  color: "var(--off-white)",
                  fontSize: "0.9rem",
                  lineHeight: 1.75,
                  marginBottom: "1.25rem",
                  fontStyle: "italic",
                }}
              >
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <div
                    style={{
                      fontFamily: "Barlow Semi Condensed, sans-serif",
                      fontWeight: 700,
                      fontSize: "0.9rem",
                      color: "var(--off-white)",
                    }}
                  >
                    {t.name}
                  </div>
                  <div style={{ color: "var(--storm-light)", fontSize: "0.75rem" }}>{t.location}</div>
                </div>
                <span
                  className="service-badge"
                  style={{ fontSize: "0.65rem" }}
                >
                  {t.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

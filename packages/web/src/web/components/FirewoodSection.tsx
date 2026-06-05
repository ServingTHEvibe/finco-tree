import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flame, Truck, Package, Star } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const orders = [
  {
    title: "Face Cord",
    amount: "~$180",
    desc: "One row of 16\" splits, 4 ft high, 8 ft long. Great for occasional use.",
    icon: "🪵",
    popular: false,
  },
  {
    title: "Full Cord",
    amount: "~$380",
    desc: "Full 128 cubic feet of split hardwood. Enough for a full winter season.",
    icon: "🔥",
    popular: true,
  },
  {
    title: "Bulk Order",
    amount: "Custom",
    desc: "Multiple cords for large properties, restaurants, or commercial use. Call for pricing.",
    icon: "🚛",
    popular: false,
  },
];

export default function FirewoodSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const logsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    // Log stacking animation
    if (logsRef.current) {
      const logs = logsRef.current.querySelectorAll(".log-item");
      logs.forEach((log, i) => {
        gsap.fromTo(
          log,
          { opacity: 0, y: -30, rotate: (Math.random() - 0.5) * 10 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 0.5,
            delay: i * 0.08,
            ease: "bounce.out",
            scrollTrigger: {
              trigger: logsRef.current,
              start: "top 75%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }

    // Cards
    const cards = sectionRef.current.querySelectorAll(".fw-card");
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: i * 0.15,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, []);

  return (
    <section id="firewood" className="py-24 relative overflow-hidden" ref={sectionRef}>
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, var(--forest-deep) 0%, #1a0e06 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: "url(/firewood.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, var(--forest-deep) 0%, rgba(8,22,11,0.8) 50%, var(--forest-deep) 100%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="section-divider mx-auto" />
          <span className="service-badge mb-4">
            <Flame size={12} />
            Split & Seasoned
          </span>
          <h2
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(2.5rem, 7vw, 5rem)",
              fontWeight: 900,
              color: "var(--off-white)",
              lineHeight: 1.0,
              textTransform: "uppercase",
              marginBottom: "1rem",
            }}
          >
            Firewood Delivered<br />
            <span className="text-gold">Right to Your Door.</span>
          </h2>
          <p style={{ color: "var(--storm-light)", maxWidth: "500px", margin: "0 auto", fontSize: "1rem", lineHeight: 1.7 }}>
            Local Iowa hardwood — oak, hickory, and ash — split and seasoned for a clean, hot burn. Delivered and stacked anywhere in the Ames metro area.
          </p>
        </div>

        {/* Visual log stack */}
        <div ref={logsRef} className="flex justify-center mb-16" aria-hidden="true">
          <div className="relative w-64 h-32">
            {Array.from({ length: 12 }).map((_, i) => (
              <div
                key={i}
                className="log-item absolute rounded-full"
                style={{
                  width: `${50 + Math.random() * 20}px`,
                  height: "22px",
                  background: `linear-gradient(90deg, #5c3d1e, #8b5e3c, #5c3d1e)`,
                  border: "1px solid rgba(255,255,255,0.06)",
                  left: `${(i % 5) * 46}px`,
                  top: `${Math.floor(i / 5) * 28}px`,
                  boxShadow: "0 3px 8px rgba(0,0,0,0.4)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Order cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {orders.map((order) => (
            <div
              key={order.title}
              className="fw-card relative rounded-lg p-6 transition-all duration-300 hover:-translate-y-2"
              style={{
                background: order.popular ? "rgba(212,168,83,0.1)" : "rgba(22,43,28,0.6)",
                border: order.popular ? "1px solid var(--sawdust-gold)" : "1px solid rgba(255,255,255,0.08)",
                cursor: "pointer",
              }}
            >
              {order.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full"
                  style={{
                    background: "var(--sawdust-gold)",
                    color: "var(--forest-deep)",
                    fontFamily: "Barlow Condensed, sans-serif",
                    fontSize: "0.7rem",
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                    whiteSpace: "nowrap",
                  }}
                >
                  Most Popular
                </div>
              )}
              <div className="text-3xl mb-3">{order.icon}</div>
              <h3
                style={{
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  color: "var(--off-white)",
                  textTransform: "uppercase",
                  marginBottom: "0.2rem",
                }}
              >
                {order.title}
              </h3>
              <div
                style={{
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontSize: "1.8rem",
                  fontWeight: 900,
                  color: "var(--sawdust-gold)",
                  marginBottom: "0.75rem",
                }}
              >
                {order.amount}
              </div>
              <p style={{ color: "var(--storm-light)", fontSize: "0.875rem", lineHeight: 1.65, marginBottom: "1.5rem" }}>
                {order.desc}
              </p>
              <a
                href="#quote"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  fontFamily: "Barlow Semi Condensed, sans-serif",
                  fontSize: "0.85rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: order.popular ? "var(--sawdust-gold)" : "var(--green-bright)",
                  textDecoration: "none",
                }}
              >
                Order Now →
              </a>
            </div>
          ))}
        </div>

        {/* Features row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: Truck, label: "Free Delivery", sub: "Ames metro area" },
            { icon: Package, label: "Stacking Included", sub: "We stack it for you" },
            { icon: Flame, label: "Seasoned Wood", sub: "12+ months dry" },
            { icon: Star, label: "Iowa Hardwood", sub: "Oak, hickory, ash" },
          ].map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.label}
                className="flex items-center gap-3 p-4 rounded"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}
              >
                <Icon size={20} style={{ color: "var(--wood-light)", flexShrink: 0 }} />
                <div>
                  <div
                    style={{
                      fontFamily: "Barlow Semi Condensed, sans-serif",
                      fontSize: "0.85rem",
                      fontWeight: 700,
                      color: "var(--off-white)",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {f.label}
                  </div>
                  <div style={{ color: "var(--storm-light)", fontSize: "0.75rem" }}>{f.sub}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

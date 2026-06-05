import { useEffect, useRef } from "react";
import { Scissors, Wrench, Flame, Wind, Shield, Truck } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Scissors,
    title: "Tree Trimming",
    subtitle: "& Pruning",
    desc: "Expert crown reduction, deadwood removal, and structural pruning for health and safety. We work on any size tree — from ornamentals to 80-foot oaks.",
    highlight: "Most popular",
    color: "#3d8b50",
    img: "/tree-trimming.jpg",
    size: "large",
  },
  {
    icon: Wrench,
    title: "Stump Grinding",
    subtitle: "Complete Removal",
    desc: "Industrial grinders eliminate stumps to 12\" below grade. Clean, fast, and full cleanup included. No stump is too big.",
    highlight: null,
    color: "#d4a853",
    img: "/stump-grinding.jpg",
    size: "small",
  },
  {
    icon: Flame,
    title: "Firewood",
    subtitle: "Delivery & Stacking",
    desc: "Split, seasoned hardwood delivered and stacked at your property. Face cords, full cords, and bulk orders for commercial properties.",
    highlight: "Year-round",
    color: "#c4894d",
    img: "/firewood.jpg",
    size: "small",
  },
  {
    icon: Wind,
    title: "Storm Emergency",
    subtitle: "24/7 Response",
    desc: "Storm damage can't wait. We respond within 2–4 hours for emergency tree removal, fallen limb clearance, and hazard mitigation.",
    highlight: "24/7",
    color: "#e74c3c",
    img: null,
    size: "wide",
  },
  {
    icon: Shield,
    title: "Tree Removal",
    subtitle: "Full Service",
    desc: "Safe, insured removal of dead, diseased, or dangerous trees. Crane-assisted removal available for complex takedowns.",
    highlight: null,
    color: "#8b5e3c",
    img: "/chainsaw.jpg",
    size: "medium",
  },
  {
    icon: Truck,
    title: "Land Clearing",
    subtitle: "& Brush Removal",
    desc: "Lot clearing, brush hogging, fence line clearing, and debris hauling. Ready your property for construction or landscaping.",
    highlight: null,
    color: "#2d6a3f",
    img: null,
    size: "medium",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll(".service-card-item");
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          delay: i * 0.1,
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
    <section id="services" ref={sectionRef} className="py-24" style={{ background: "var(--forest-deep)" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <div className="section-divider" />
            <span className="service-badge mb-4">Kelley & Ames, Iowa</span>
            <h2
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "clamp(2.8rem, 7vw, 5rem)",
                fontWeight: 900,
                color: "var(--off-white)",
                lineHeight: 1.0,
                textTransform: "uppercase",
              }}
            >
              Everything Your<br />
              <span className="text-gold">Property Needs.</span>
            </h2>
          </div>
          <p
            style={{
              color: "var(--storm-light)",
              maxWidth: "340px",
              fontSize: "0.95rem",
              lineHeight: 1.7,
              flexShrink: 0,
            }}
          >
            From routine trimming to emergency response — Finco handles every tree and wood service in the Ames metro area.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          className="grid gap-4"
          style={{
            gridTemplateColumns: "repeat(12, 1fr)",
            gridAutoRows: "minmax(180px, auto)",
          }}
        >
          {/* Large: Tree Trimming */}
          <ServiceCard service={services[0]} style={{ gridColumn: "span 7", gridRow: "span 2" }} />
          {/* Small: Stump */}
          <ServiceCard service={services[1]} style={{ gridColumn: "span 5" }} />
          {/* Small: Firewood */}
          <ServiceCard service={services[2]} style={{ gridColumn: "span 5" }} />
          {/* Wide: Emergency */}
          <ServiceCard service={services[3]} style={{ gridColumn: "span 12" }} />
          {/* Medium: Removal */}
          <ServiceCard service={services[4]} style={{ gridColumn: "span 6" }} />
          {/* Medium: Clearing */}
          <ServiceCard service={services[5]} style={{ gridColumn: "span 6" }} />
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  style,
}: {
  service: (typeof services)[0];
  style: React.CSSProperties;
}) {
  const Icon = service.icon;
  return (
    <div
      className="service-card service-card-item relative rounded-lg overflow-hidden group"
      style={{
        ...style,
        background: "var(--forest-mid)",
        border: "1px solid rgba(255,255,255,0.06)",
        cursor: "pointer",
        minHeight: "180px",
      }}
    >
      {/* Background image */}
      {service.img && (
        <div
          className="absolute inset-0 transition-transform duration-700 group-hover:scale-105"
          style={{
            backgroundImage: `url(${service.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.25,
          }}
        />
      )}

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, rgba(8,22,11,0.85) 0%, rgba(8,22,11,0.4) 100%)`,
        }}
      />

      {/* Accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 transition-all duration-300 group-hover:opacity-100"
        style={{ background: service.color, opacity: 0.6 }}
      />

      {/* Content */}
      <div className="relative z-10 p-6 h-full flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-10 h-10 rounded flex items-center justify-center"
              style={{ background: `${service.color}22`, border: `1px solid ${service.color}44` }}
            >
              <Icon size={20} style={{ color: service.color }} />
            </div>
            {service.highlight && (
              <span
                style={{
                  fontFamily: "Barlow Semi Condensed, sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: service.color,
                  background: `${service.color}1a`,
                  border: `1px solid ${service.color}44`,
                  padding: "0.2rem 0.6rem",
                  borderRadius: "2px",
                }}
              >
                {service.highlight}
              </span>
            )}
          </div>
          <h3
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: service.size === "large" ? "1.8rem" : "1.4rem",
              fontWeight: 800,
              color: "var(--off-white)",
              textTransform: "uppercase",
              lineHeight: 1.1,
              marginBottom: "0.2rem",
            }}
          >
            {service.title}
          </h3>
          <div
            style={{
              fontFamily: "Barlow Semi Condensed, sans-serif",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: service.color,
              marginBottom: "0.75rem",
            }}
          >
            {service.subtitle}
          </div>
          <p
            style={{
              color: "rgba(245,240,232,0.65)",
              fontSize: "0.875rem",
              lineHeight: 1.65,
              maxWidth: service.size === "wide" ? "600px" : "100%",
            }}
          >
            {service.desc}
          </p>
        </div>
        <a
          href="#quote"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            fontFamily: "Barlow Semi Condensed, sans-serif",
            fontSize: "0.8rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: service.color,
            textDecoration: "none",
            marginTop: "1rem",
            transition: "gap 0.2s",
          }}
        >
          Get Quote →
        </a>
      </div>
    </div>
  );
}

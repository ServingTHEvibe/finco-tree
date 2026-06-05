import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    before: "/chainsaw.jpg",
    after: "/tree-trimming.jpg",
    label: "Crown Reduction",
    location: "Ames, IA",
    service: "Tree Trimming",
  },
  {
    before: "/stump-grinding.jpg",
    after: "/firewood.jpg",
    label: "Stump Removal",
    location: "Nevada, IA",
    service: "Stump Grinding",
  },
  {
    before: "/hero-arborist.jpg",
    after: "/oak-tree.jpg",
    label: "Oak Shaping",
    location: "Huxley, IA",
    service: "Tree Trimming",
  },
];

function BeforeAfterSlider({ before, after }: { before: string; after: string }) {
  const [pos, setPos] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const p = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setPos(p);
  };

  return (
    <div
      ref={sliderRef}
      className="ba-slider w-full h-72 rounded-lg relative select-none"
      onMouseDown={() => (dragging.current = true)}
      onMouseUp={() => (dragging.current = false)}
      onMouseLeave={() => (dragging.current = false)}
      onMouseMove={(e) => dragging.current && updatePos(e.clientX)}
      onTouchMove={(e) => updatePos(e.touches[0].clientX)}
      style={{ cursor: "col-resize" }}
    >
      {/* After (full) */}
      <img src={after} alt="After" className="absolute inset-0 w-full h-full object-cover" style={{ borderRadius: "0.5rem" }} />
      {/* Before (clipped) */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%`, borderRadius: "0.5rem 0 0 0.5rem" }}>
        <img src={before} alt="Before" className="w-full h-full object-cover" style={{ width: `${(100 / pos) * 100}%`, maxWidth: "none" }} />
      </div>
      {/* Divider */}
      <div
        className="absolute top-0 bottom-0 w-0.5 pointer-events-none"
        style={{ left: `${pos}%`, background: "white", boxShadow: "0 0 10px rgba(0,0,0,0.5)" }}
      >
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ background: "white", boxShadow: "0 2px 12px rgba(0,0,0,0.4)" }}
        >
          <div className="flex gap-0.5">
            <ChevronLeft size={10} style={{ color: "#333" }} />
            <ChevronRight size={10} style={{ color: "#333" }} />
          </div>
        </div>
      </div>
      {/* Labels */}
      <span
        className="absolute bottom-3 left-3 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider"
        style={{ background: "rgba(0,0,0,0.7)", color: "white", fontFamily: "Barlow Semi Condensed, sans-serif" }}
      >
        Before
      </span>
      <span
        className="absolute bottom-3 right-3 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider"
        style={{ background: "rgba(45,106,63,0.9)", color: "white", fontFamily: "Barlow Semi Condensed, sans-serif" }}
      >
        After
      </span>
    </div>
  );
}

export default function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const cards = sectionRef.current.querySelectorAll(".gallery-card");
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, scale: 0.94, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.7,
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
    <section id="gallery" className="py-24" style={{ background: "var(--forest-mid)" }} ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="section-divider mx-auto" />
          <span className="service-badge mb-4">Real Results</span>
          <h2
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 900,
              color: "var(--off-white)",
              lineHeight: 1.05,
              textTransform: "uppercase",
            }}
          >
            Before & After.<br />
            <span className="text-gold">See the Difference.</span>
          </h2>
          <p style={{ color: "var(--storm-light)", maxWidth: "460px", margin: "0.75rem auto 0", lineHeight: 1.7 }}>
            Drag the slider to see what Finco's work looks like on real properties in the Ames area.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div key={i} className="gallery-card">
              <BeforeAfterSlider before={project.before} after={project.after} />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div
                    style={{
                      fontFamily: "Barlow Condensed, sans-serif",
                      fontSize: "1.1rem",
                      fontWeight: 700,
                      color: "var(--off-white)",
                      textTransform: "uppercase",
                    }}
                  >
                    {project.label}
                  </div>
                  <div style={{ color: "var(--storm-light)", fontSize: "0.8rem" }}>{project.location}</div>
                </div>
                <span
                  className="service-badge"
                  style={{ fontSize: "0.7rem" }}
                >
                  {project.service}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Phone, Upload, ChevronDown, Zap, Shield, Clock } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// Canvas-based particle system — sawdust + leaves
function useParticles(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type Particle = {
      x: number; y: number; vx: number; vy: number;
      size: number; opacity: number; type: "sawdust" | "leaf";
      rot: number; rotSpeed: number; color: string;
    };

    const particles: Particle[] = [];

    const spawnParticle = (): Particle => {
      const isSawdust = Math.random() > 0.3;
      return {
        x: Math.random() * canvas.width,
        y: isSawdust ? canvas.height + 10 : -20,
        vx: (Math.random() - 0.5) * 0.8,
        vy: isSawdust ? -(0.4 + Math.random() * 0.8) : (0.6 + Math.random() * 1.2),
        size: isSawdust ? 2 + Math.random() * 3 : 5 + Math.random() * 7,
        opacity: 0.15 + Math.random() * 0.45,
        type: isSawdust ? "sawdust" : "leaf",
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.06,
        color: isSawdust
          ? `rgba(212,168,83,${0.3 + Math.random() * 0.4})`
          : `rgba(${45 + Math.floor(Math.random() * 40)},${90 + Math.floor(Math.random() * 40)},${40 + Math.floor(Math.random() * 30)},${0.4 + Math.random() * 0.4})`,
      };
    };

    for (let i = 0; i < 40; i++) {
      const p = spawnParticle();
      p.y = Math.random() * canvas.height;
      particles.push(p);
    }

    let frameId: number;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.rotSpeed;

        // wind wobble
        p.vx += Math.sin(Date.now() * 0.001 + i) * 0.008;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.opacity;

        if (p.type === "sawdust") {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.4, p.size * 0.7, 0, 0, Math.PI * 2);
          ctx.fill();
          // leaf vein
          ctx.strokeStyle = `rgba(255,255,255,0.15)`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(0, -p.size * 0.6);
          ctx.lineTo(0, p.size * 0.6);
          ctx.stroke();
        }
        ctx.restore();

        // recycle
        if (p.type === "sawdust" && p.y < -20) {
          particles[i] = spawnParticle();
          particles[i].y = canvas.height + 10;
          particles[i].type = "sawdust";
        } else if (p.type === "leaf" && p.y > canvas.height + 20) {
          particles[i] = spawnParticle();
          particles[i].y = -20;
          particles[i].type = "leaf";
        }
      }

      frameId = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", resize);
    };
  }, [canvasRef]);
}

export default function VideoHero() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const fgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const vignetteRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);

  useParticles(canvasRef);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation (plays on load, before scroll)
      const entrance = gsap.timeline({ delay: 0.2 });

      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll(".hero-line");
        entrance.fromTo(
          lines,
          { y: 70, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.14, duration: 1.0, ease: "power3.out" }
        );
      }
      if (ctaRef.current) {
        entrance.fromTo(
          ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
          "-=0.5"
        );
      }

      // Scroll-scrubbed parallax timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.2,
          pin: stickyRef.current,
          pinSpacing: false,
          anticipatePin: 1,
        },
      });

      // 0→0.3: Ken Burns zoom in
      tl.to(imgRef.current, { scale: 1.12, duration: 0.3, ease: "none" }, 0);

      // 0→0.3: sky layer drifts up slightly
      tl.to(skyRef.current, { y: "-6%", duration: 0.3, ease: "none" }, 0);

      // 0→0.3: foreground logs/stump drift down
      tl.to(fgRef.current, { y: "4%", duration: 0.3, ease: "none" }, 0);

      // 0.25→0.55: text fades out as content scrolls off
      tl.to(textRef.current, { opacity: 0, y: -40, duration: 0.25, ease: "power2.in" }, 0.25);

      // 0.3→0.6: vignette deepens
      tl.to(vignetteRef.current, { opacity: 1, duration: 0.3, ease: "none" }, 0.3);

      // 0.55→0.8: image continues zooming
      tl.to(imgRef.current, { scale: 1.22, duration: 0.25, ease: "none" }, 0.55);

      // 0.7→1.0: image de-saturates toward dark
      tl.to(imgRef.current, {
        filter: "brightness(0.35) saturate(0.4)",
        duration: 0.3,
        ease: "none",
      }, 0.7);

      // Scroll hint fades out quickly
      tl.to(scrollHintRef.current, { opacity: 0, duration: 0.1 }, 0.05);

    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    // Outer wrapper drives scroll distance (300vh)
    <div ref={wrapperRef} style={{ height: "300vh", position: "relative" }}>
      {/* Sticky inner — stays viewport-pinned while outer scrolls */}
      <div
        ref={stickyRef}
        style={{
          position: "sticky",
          top: 0,
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          background: "var(--forest-deep)",
        }}
      >
        {/* Base hero image — parallax zoom container */}
        <div
          ref={imgRef}
          style={{
            position: "absolute",
            inset: "-5%",
            transformOrigin: "center center",
            willChange: "transform, filter",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: "url(/hero-scene.jpg)",
              backgroundSize: "cover",
              backgroundPosition: "center 30%",
            }}
          />
        </div>

        {/* Sky parallax layer */}
        <div
          ref={skyRef}
          style={{
            position: "absolute",
            inset: "-5%",
            backgroundImage: "url(/hero-scene.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center 0%",
            maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, transparent 45%)",
            WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 45%)",
            opacity: 0.5,
            willChange: "transform",
          }}
        />

        {/* Foreground layer (logs / base) */}
        <div
          ref={fgRef}
          style={{
            position: "absolute",
            inset: "-5%",
            backgroundImage: "url(/hero-scene.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center 80%",
            maskImage: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%)",
            WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 40%)",
            opacity: 0.6,
            willChange: "transform",
          }}
        />

        {/* Gradient overlay — always present */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(8,22,11,0.25) 0%, rgba(8,22,11,0.45) 45%, rgba(8,22,11,0.92) 100%)",
            zIndex: 2,
          }}
        />

        {/* Deep vignette — scroll-driven */}
        <div
          ref={vignetteRef}
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at center, transparent 30%, rgba(2,8,4,0.88) 100%)",
            zIndex: 3,
            opacity: 0,
            pointerEvents: "none",
          }}
        />

        {/* Particle canvas */}
        <canvas
          ref={canvasRef}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 4,
            pointerEvents: "none",
          }}
        />

        {/* Hero text content */}
        <div
          ref={textRef}
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 10,
            display: "flex",
            flexDirection: "column",
            justifyContent: "flex-end",
            padding: "0 1.5rem 5rem",
            maxWidth: "1280px",
            margin: "0 auto",
            left: 0,
            right: 0,
          }}
        >
          {/* Badge pills */}
          <div
            ref={ctaRef}
            style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginBottom: "2rem", opacity: 0 }}
          >
            {[
              { icon: Zap, label: "Same-Day Response", color: "var(--sawdust-gold)" },
              { icon: Shield, label: "Fully Insured", color: "var(--green-bright)" },
              { icon: Clock, label: "24/7 Emergency", color: "var(--danger-bright)" },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  padding: "0.4rem 0.85rem",
                  borderRadius: "9999px",
                  background: "rgba(8,22,11,0.72)",
                  border: `1px solid ${color}44`,
                  backdropFilter: "blur(10px)",
                }}
              >
                <Icon size={11} style={{ color }} />
                <span
                  style={{
                    fontFamily: "Barlow Semi Condensed, sans-serif",
                    fontSize: "0.72rem",
                    fontWeight: 600,
                    letterSpacing: "0.09em",
                    textTransform: "uppercase",
                    color,
                  }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Headline */}
          <div ref={headlineRef} style={{ overflow: "hidden", marginBottom: "1.5rem" }}>
            {[
              { text: "Tree Trimming,", gold: false },
              { text: "Stump Grinding &", gold: false },
              { text: "Firewood Around Ames.", gold: true },
            ].map(({ text, gold }) => (
              <h1
                key={text}
                className="hero-line"
                style={{
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontSize: "clamp(2.8rem, 8.5vw, 7.5rem)",
                  fontWeight: 900,
                  color: gold ? "var(--sawdust-gold)" : "var(--off-white)",
                  lineHeight: 1.0,
                  textTransform: "uppercase",
                  letterSpacing: "-0.01em",
                  marginBottom: "0.15rem",
                  textShadow: "0 2px 24px rgba(2,8,4,0.7)",
                }}
              >
                {text}
              </h1>
            ))}
          </div>

          {/* Subheadline */}
          <p
            className="hero-line"
            style={{
              color: "rgba(245,240,232,0.72)",
              fontSize: "clamp(0.95rem, 2.2vw, 1.2rem)",
              lineHeight: 1.7,
              maxWidth: "560px",
              marginBottom: "2.5rem",
              fontFamily: "Inter, sans-serif",
              textShadow: "0 1px 12px rgba(2,8,4,0.6)",
            }}
          >
            Upload photos, get a fast estimate, and solve tree problems before
            they become expensive. Serving Kelley, Ames, and all of Story County.
          </p>

          {/* CTA buttons */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }}>
            <a
              href="#quote"
              className="btn-primary"
              style={{ fontSize: "1rem", padding: "1rem 2rem" }}
            >
              <Upload size={18} />
              Upload Tree Photos
            </a>
            <a
              href="#quote"
              className="btn-secondary"
              style={{ fontSize: "1rem", padding: "1rem 2rem" }}
            >
              Get Fast Quote
            </a>
            <a
              href="tel:+15151234567"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.45rem",
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "1rem",
                fontWeight: 700,
                color: "var(--sawdust-gold)",
                textDecoration: "none",
                padding: "1rem 0",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              <Phone size={16} />
              (515) 123-4567
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          ref={scrollHintRef}
          style={{
            position: "absolute",
            bottom: "2rem",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.4rem",
            zIndex: 20,
            opacity: 0.5,
          }}
        >
          <span
            style={{
              fontFamily: "Barlow Semi Condensed, sans-serif",
              fontSize: "0.6rem",
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: "var(--off-white)",
            }}
          >
            Scroll
          </span>
          <ChevronDown size={17} color="white" style={{ animation: "bounce 1.4s infinite" }} />
        </div>
      </div>
    </div>
  );
}

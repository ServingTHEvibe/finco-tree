import { useEffect, useState } from "react";
import { Phone, Menu, X, TreePine } from "lucide-react";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Services", href: "#services" },
    { label: "Stump Grinding", href: "#stump" },
    { label: "Firewood", href: "#firewood" },
    { label: "Gallery", href: "#gallery" },
    { label: "Service Area", href: "#area" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "nav-blur border-b border-white/5" : ""
      }`}
      style={{ background: scrolled ? "rgba(8,22,11,0.92)" : "transparent" }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div
            className="w-9 h-9 rounded flex items-center justify-center"
            style={{ background: "var(--green-accent)" }}
          >
            <TreePine size={20} color="white" />
          </div>
          <div>
            <div
              className="font-display font-700 text-lg leading-none tracking-wide uppercase"
              style={{ color: "var(--off-white)", fontFamily: "Barlow Condensed, sans-serif", fontWeight: 700, fontSize: "1.2rem" }}
            >
              FINCO TREE
            </div>
            <div
              className="text-xs tracking-widest"
              style={{ color: "var(--sawdust-gold)", fontFamily: "Barlow Semi Condensed, sans-serif", fontSize: "0.65rem", letterSpacing: "0.15em" }}
            >
              & WOOD SERVICE
            </div>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                color: "var(--storm-light)",
                fontFamily: "Barlow Semi Condensed, sans-serif",
                fontSize: "0.85rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                transition: "color 0.2s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--off-white)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--storm-light)")}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+15151234567"
            className="flex items-center gap-2"
            style={{
              color: "var(--sawdust-gold)",
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "1.05rem",
              fontWeight: 700,
              textDecoration: "none",
            }}
          >
            <Phone size={16} />
            (515) 123-4567
          </a>
          <a href="#quote" className="btn-primary text-sm" style={{ padding: "0.6rem 1.4rem", fontSize: "0.85rem" }}>
            Get Quote
          </a>
        </div>

        {/* Mobile menu btn */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          style={{ color: "var(--off-white)", background: "none", border: "none", cursor: "pointer" }}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="md:hidden border-t"
          style={{ background: "rgba(8,22,11,0.97)", borderColor: "rgba(45,106,63,0.3)" }}
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                style={{
                  color: "var(--off-white)",
                  fontFamily: "Barlow Semi Condensed, sans-serif",
                  fontSize: "1.1rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:+15151234567"
              className="flex items-center gap-2"
              style={{
                color: "var(--sawdust-gold)",
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "1.2rem",
                fontWeight: 700,
                textDecoration: "none",
                marginTop: "0.5rem",
              }}
            >
              <Phone size={18} />
              (515) 123-4567
            </a>
            <a href="#quote" className="btn-primary" onClick={() => setOpen(false)}>
              Get Fast Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

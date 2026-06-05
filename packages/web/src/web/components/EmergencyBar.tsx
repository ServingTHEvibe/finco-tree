import { AlertTriangle, Phone } from "lucide-react";

export default function EmergencyBar() {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        background: "linear-gradient(90deg, #1a0505 0%, #2d0a0a 50%, #1a0505 100%)",
        borderTop: "1px solid rgba(231,76,60,0.3)",
        borderBottom: "1px solid rgba(231,76,60,0.3)",
      }}
    >
      {/* Moving background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, transparent 0, transparent 40px, rgba(231,76,60,0.3) 40px, rgba(231,76,60,0.3) 41px)`,
          animation: "scroll-bg 8s linear infinite",
        }}
      />

      <style>{`
        @keyframes scroll-bg {
          0% { backgroundPositionX: 0; }
          100% { backgroundPositionX: 41px; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center w-8 h-8 rounded"
            style={{ background: "rgba(231,76,60,0.15)", border: "1px solid rgba(231,76,60,0.4)" }}
          >
            <AlertTriangle size={16} style={{ color: "var(--danger-bright)" }} />
          </div>
          <div>
            <span
              style={{
                fontFamily: "Barlow Condensed, sans-serif",
                fontSize: "1rem",
                fontWeight: 800,
                color: "white",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Storm Damage? Tree Down?
            </span>
            <span
              style={{
                fontFamily: "Barlow Semi Condensed, sans-serif",
                fontSize: "0.85rem",
                color: "rgba(255,255,255,0.6)",
                marginLeft: "0.5rem",
              }}
            >
              We respond within 2–4 hours, 24/7
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="tel:+15151234567"
            className="btn-danger flex items-center gap-2"
            style={{ padding: "0.6rem 1.4rem", fontSize: "0.9rem" }}
          >
            <Phone size={15} />
            Emergency Line: (515) 123-4567
          </a>
          <a
            href="#quote"
            className="btn-secondary"
            style={{ padding: "0.6rem 1.2rem", fontSize: "0.85rem", borderColor: "rgba(231,76,60,0.4)", color: "rgba(255,255,255,0.8)" }}
          >
            Request Online
          </a>
        </div>
      </div>
    </div>
  );
}

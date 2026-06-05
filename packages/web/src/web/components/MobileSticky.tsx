import { Phone, Upload, FileText } from "lucide-react";

export default function MobileSticky() {
  return (
    <div className="mobile-sticky">
      <a
        href="tel:+15151234567"
        className="flex-1 flex flex-col items-center justify-center gap-1 py-1 rounded"
        style={{
          background: "rgba(231,76,60,0.15)",
          border: "1px solid rgba(231,76,60,0.3)",
          textDecoration: "none",
          color: "var(--danger-bright)",
        }}
      >
        <Phone size={18} />
        <span
          style={{
            fontFamily: "Barlow Condensed, sans-serif",
            fontSize: "0.65rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Call Now
        </span>
      </a>

      <a
        href="#quote"
        className="flex-1 flex flex-col items-center justify-center gap-1 py-1 rounded"
        style={{
          background: "rgba(212,168,83,0.15)",
          border: "1px solid rgba(212,168,83,0.3)",
          textDecoration: "none",
          color: "var(--sawdust-gold)",
        }}
      >
        <Upload size={18} />
        <span
          style={{
            fontFamily: "Barlow Condensed, sans-serif",
            fontSize: "0.65rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Upload Photo
        </span>
      </a>

      <a
        href="#quote"
        className="flex-1 flex flex-col items-center justify-center gap-1 py-1 rounded"
        style={{
          background: "var(--green-accent)",
          textDecoration: "none",
          color: "white",
        }}
      >
        <FileText size={18} />
        <span
          style={{
            fontFamily: "Barlow Condensed, sans-serif",
            fontSize: "0.65rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.08em",
          }}
        >
          Get Estimate
        </span>
      </a>
    </div>
  );
}

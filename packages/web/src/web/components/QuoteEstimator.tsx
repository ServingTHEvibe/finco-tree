import { useState, useRef, useCallback } from "react";
import { Upload, X, ChevronRight, ChevronLeft, Check, AlertTriangle, Camera } from "lucide-react";
import { api } from "../lib/api";
import { useMutation } from "@tanstack/react-query";

const STEPS = ["Service", "Details", "Photos", "Contact", "Done"];

interface FormData {
  serviceType: string;
  description: string;
  treeSize: string;
  nearStructures: string;
  stormDamage: string;
  cleanupNeeded: string;
  accessDifficulty: string;
  urgency: string;
  photos: File[];
  name: string;
  email: string;
  phone: string;
  address: string;
}

const INITIAL: FormData = {
  serviceType: "",
  description: "",
  treeSize: "",
  nearStructures: "",
  stormDamage: "",
  cleanupNeeded: "",
  accessDifficulty: "",
  urgency: "",
  photos: [],
  name: "",
  email: "",
  phone: "",
  address: "",
};

export default function QuoteEstimator() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(INITIAL);
  const [dragOver, setDragOver] = useState(false);
  const [photoPreviews, setPhotoPreviews] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const submitMutation = useMutation({
    mutationFn: async () => {
      const res = await api.quotes.$post({
        json: {
          name: form.name,
          email: form.email,
          phone: form.phone,
          address: form.address,
          serviceType: form.serviceType,
          description: form.description,
          urgency: form.urgency,
          treeSize: form.treeSize,
          nearStructures: form.nearStructures,
          stormDamage: form.stormDamage,
          cleanupNeeded: form.cleanupNeeded,
          accessDifficulty: form.accessDifficulty,
          photoUrls: [],
        },
      });
      return res.json();
    },
    onSuccess: () => setStep(4),
  });

  const set = (k: keyof FormData, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const addPhotos = useCallback((files: FileList | null) => {
    if (!files) return;
    const arr = Array.from(files);
    arr.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPhotoPreviews((p) => [...p, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
    setForm((f) => ({ ...f, photos: [...f.photos, ...arr] }));
  }, []);

  const removePhoto = (i: number) => {
    setPhotoPreviews((p) => p.filter((_, idx) => idx !== i));
    setForm((f) => ({ ...f, photos: f.photos.filter((_, idx) => idx !== i) }));
  };

  const canNext = () => {
    if (step === 0) return !!form.serviceType && !!form.urgency;
    if (step === 1) return !!form.description && !!form.treeSize;
    if (step === 2) return true;
    if (step === 3) return !!form.name && !!form.email && !!form.phone && !!form.address;
    return false;
  };

  return (
    <section id="quote" className="relative py-24" style={{ background: "var(--forest-dark)" }}>
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, var(--green-accent) 0, var(--green-accent) 1px, transparent 0, transparent 50%)`,
          backgroundSize: "24px 24px",
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="service-badge mb-4">
            <Camera size={12} />
            AI Photo Estimator
          </span>
          <h2
            className="font-display uppercase mb-4"
            style={{
              fontFamily: "Barlow Condensed, sans-serif",
              fontSize: "clamp(2.5rem, 6vw, 4rem)",
              fontWeight: 800,
              color: "var(--off-white)",
              lineHeight: 1.05,
            }}
          >
            Upload Photos.
            <br />
            <span className="text-gold">Get a Fast Estimate.</span>
          </h2>
          <p style={{ color: "var(--storm-light)", maxWidth: "540px", margin: "0 auto", fontSize: "1rem", lineHeight: 1.7 }}>
            Send us photos of your tree or stump and describe the issue. We'll call you back with a real estimate — usually within the hour.
          </p>
        </div>

        {/* Step indicators */}
        {step < 4 && (
          <div className="flex items-center justify-center gap-2 mb-10">
            {STEPS.slice(0, 4).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className="flex items-center gap-2 transition-all"
                  style={{ opacity: i <= step ? 1 : 0.4 }}
                >
                  <div
                    className="flex items-center justify-center rounded-full text-xs font-bold transition-all"
                    style={{
                      width: "28px",
                      height: "28px",
                      background: i < step ? "var(--green-accent)" : i === step ? "var(--sawdust-gold)" : "rgba(255,255,255,0.1)",
                      color: i < step ? "white" : i === step ? "var(--forest-deep)" : "var(--storm-light)",
                      fontFamily: "Barlow Condensed, sans-serif",
                      fontWeight: 700,
                    }}
                  >
                    {i < step ? <Check size={14} /> : i + 1}
                  </div>
                  <span
                    className="hidden sm:block text-xs font-semibold tracking-wider uppercase"
                    style={{
                      color: i === step ? "var(--sawdust-gold)" : "var(--storm-light)",
                      fontFamily: "Barlow Semi Condensed, sans-serif",
                      fontSize: "0.75rem",
                      letterSpacing: "0.1em",
                    }}
                  >
                    {s}
                  </span>
                </div>
                {i < 3 && <div className="w-8 h-px" style={{ background: "rgba(255,255,255,0.1)" }} />}
              </div>
            ))}
          </div>
        )}

        {/* Form card */}
        <div
          className="rounded-lg overflow-hidden"
          style={{
            background: "rgba(22,43,28,0.7)",
            border: "1px solid rgba(45,106,63,0.3)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* Step 0: Service Type */}
          {step === 0 && (
            <div className="p-8">
              <h3
                className="mb-6"
                style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--off-white)", textTransform: "uppercase" }}
              >
                What do you need?
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-8">
                {[
                  { val: "tree-trimming", label: "Tree Trimming", icon: "🌿" },
                  { val: "tree-removal", label: "Tree Removal", icon: "🪓" },
                  { val: "stump-grinding", label: "Stump Grinding", icon: "⚙️" },
                  { val: "firewood", label: "Firewood Delivery", icon: "🪵" },
                  { val: "emergency", label: "Storm Emergency", icon: "⚡" },
                  { val: "other", label: "Other / Not Sure", icon: "❓" },
                ].map((s) => (
                  <button
                    key={s.val}
                    onClick={() => set("serviceType", s.val)}
                    className="p-4 rounded text-left transition-all"
                    style={{
                      background:
                        form.serviceType === s.val
                          ? "rgba(212,168,83,0.15)"
                          : "rgba(255,255,255,0.04)",
                      border:
                        form.serviceType === s.val
                          ? "1px solid var(--sawdust-gold)"
                          : "1px solid rgba(255,255,255,0.1)",
                      cursor: "pointer",
                    }}
                  >
                    <div className="text-2xl mb-2">{s.icon}</div>
                    <div
                      style={{
                        fontFamily: "Barlow Semi Condensed, sans-serif",
                        fontSize: "0.9rem",
                        fontWeight: 600,
                        color: form.serviceType === s.val ? "var(--sawdust-gold)" : "var(--off-white)",
                        textTransform: "uppercase",
                        letterSpacing: "0.06em",
                      }}
                    >
                      {s.label}
                    </div>
                  </button>
                ))}
              </div>

              <div>
                <label className="form-label">How urgent is this?</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: "emergency", label: "Emergency\n(Today)", cls: "emergency" },
                    { val: "soon", label: "Soon\n(This Week)", cls: "" },
                    { val: "planning", label: "Planning\n(No Rush)", cls: "" },
                  ].map((u) => (
                    <button
                      key={u.val}
                      onClick={() => set("urgency", u.val)}
                      className={`urgency-btn ${u.cls} ${form.urgency === u.val ? "selected" : ""}`}
                      style={{ whiteSpace: "pre-line", lineHeight: 1.3 }}
                    >
                      {u.val === "emergency" && <AlertTriangle size={14} className="mx-auto mb-1" style={{ display: "block" }} />}
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Details */}
          {step === 1 && (
            <div className="p-8">
              <h3
                className="mb-6"
                style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--off-white)", textTransform: "uppercase" }}
              >
                Tell us about the job
              </h3>
              <div className="grid gap-4">
                <div>
                  <label className="form-label">Describe the issue</label>
                  <textarea
                    className="form-input"
                    placeholder="e.g. Large oak tree overhanging roof, dead branches, need cleanup..."
                    value={form.description}
                    onChange={(e) => set("description", e.target.value)}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Tree / stump size</label>
                    <select className="form-select" value={form.treeSize} onChange={(e) => set("treeSize", e.target.value)}>
                      <option value="">Select size</option>
                      <option>Small (under 20 ft)</option>
                      <option>Medium (20–50 ft)</option>
                      <option>Large (50–80 ft)</option>
                      <option>Very Large (80+ ft)</option>
                      <option>Multiple trees</option>
                    </select>
                  </div>
                  <div>
                    <label className="form-label">Access difficulty</label>
                    <select className="form-select" value={form.accessDifficulty} onChange={(e) => set("accessDifficulty", e.target.value)}>
                      <option value="">Select</option>
                      <option>Easy — open yard</option>
                      <option>Moderate — some obstacles</option>
                      <option>Difficult — fenced/tight</option>
                      <option>Very Difficult — no equipment access</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { key: "nearStructures", label: "Near structures?", opts: ["Yes — house/fence/wire", "Yes — road/driveway", "No"] },
                    { key: "stormDamage", label: "Storm damage?", opts: ["Yes — recent storm", "No — pre-existing", "Not sure"] },
                    { key: "cleanupNeeded", label: "Debris cleanup?", opts: ["Yes — full cleanup", "Partial cleanup", "No — just the work"] },
                  ].map((q) => (
                    <div key={q.key}>
                      <label className="form-label">{q.label}</label>
                      <select
                        className="form-select"
                        value={(form as any)[q.key]}
                        onChange={(e) => set(q.key as any, e.target.value)}
                      >
                        <option value="">Select</option>
                        {q.opts.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Photos */}
          {step === 2 && (
            <div className="p-8">
              <h3
                className="mb-2"
                style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--off-white)", textTransform: "uppercase" }}
              >
                Upload tree photos
              </h3>
              <p style={{ color: "var(--storm-light)", fontSize: "0.9rem", marginBottom: "1.5rem" }}>
                Photos help us give you a more accurate estimate. Skip if you don't have them ready.
              </p>

              <div
                className={`upload-zone p-10 text-center mb-4 ${dragOver ? "drag-over" : ""}`}
                onClick={() => fileRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => { e.preventDefault(); setDragOver(false); addPhotos(e.dataTransfer.files); }}
              >
                <Upload size={32} style={{ color: "var(--sawdust-gold)", margin: "0 auto 0.75rem" }} />
                <p style={{ fontFamily: "Barlow Semi Condensed, sans-serif", fontWeight: 600, fontSize: "1rem", color: "var(--off-white)", marginBottom: "0.4rem" }}>
                  Drag photos here or click to upload
                </p>
                <p style={{ color: "var(--storm-light)", fontSize: "0.8rem" }}>JPG, PNG — up to 10 photos</p>
                <input
                  ref={fileRef}
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => addPhotos(e.target.files)}
                />
              </div>

              {photoPreviews.length > 0 && (
                <div className="grid grid-cols-3 gap-3">
                  {photoPreviews.map((src, i) => (
                    <div key={i} className="relative rounded overflow-hidden aspect-square">
                      <img src={src} alt="" className="w-full h-full object-cover" />
                      <button
                        onClick={() => removePhoto(i)}
                        className="absolute top-1 right-1 rounded-full p-1"
                        style={{ background: "rgba(0,0,0,0.7)", border: "none", cursor: "pointer", color: "white" }}
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Contact */}
          {step === 3 && (
            <div className="p-8">
              <h3
                className="mb-6"
                style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: "1.5rem", fontWeight: 700, color: "var(--off-white)", textTransform: "uppercase" }}
              >
                Where do we reach you?
              </h3>
              <div className="grid gap-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="form-label">Full Name</label>
                    <input className="form-input" placeholder="John Smith" value={form.name} onChange={(e) => set("name", e.target.value)} />
                  </div>
                  <div>
                    <label className="form-label">Phone Number</label>
                    <input className="form-input" placeholder="(515) 000-0000" value={form.phone} onChange={(e) => set("phone", e.target.value)} />
                  </div>
                </div>
                <div>
                  <label className="form-label">Email</label>
                  <input className="form-input" type="email" placeholder="john@email.com" value={form.email} onChange={(e) => set("email", e.target.value)} />
                </div>
                <div>
                  <label className="form-label">Property Address</label>
                  <input className="form-input" placeholder="123 Main St, Ames, IA 50010" value={form.address} onChange={(e) => set("address", e.target.value)} />
                </div>
                <p style={{ color: "var(--storm-light)", fontSize: "0.8rem" }}>
                  We'll call or text you within 1 hour with your estimate. No spam, ever.
                </p>
              </div>
            </div>
          )}

          {/* Step 4: Done */}
          {step === 4 && (
            <div className="p-8 text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: "var(--green-accent)" }}
              >
                <Check size={32} color="white" />
              </div>
              <h3
                className="mb-3"
                style={{ fontFamily: "Barlow Condensed, sans-serif", fontSize: "2rem", fontWeight: 800, color: "var(--off-white)", textTransform: "uppercase" }}
              >
                Quote Request Sent!
              </h3>
              <p style={{ color: "var(--storm-light)", maxWidth: "400px", margin: "0 auto 2rem", lineHeight: 1.7 }}>
                We received your request and will call or text {form.phone || "you"} within 1 hour with a fast estimate.
              </p>
              <a href="tel:+15151234567" className="btn-primary">
                Call Now to Expedite
              </a>
            </div>
          )}

          {/* Navigation */}
          {step < 4 && (
            <div
              className="flex items-center justify-between px-8 py-5"
              style={{ borderTop: "1px solid rgba(45,106,63,0.2)" }}
            >
              <button
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                className="flex items-center gap-2"
                style={{
                  background: "none",
                  border: "none",
                  color: step === 0 ? "transparent" : "var(--storm-light)",
                  cursor: step === 0 ? "default" : "pointer",
                  fontFamily: "Barlow Semi Condensed, sans-serif",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                }}
                disabled={step === 0}
              >
                <ChevronLeft size={18} /> Back
              </button>

              {step < 3 ? (
                <button
                  onClick={() => setStep((s) => s + 1)}
                  disabled={!canNext()}
                  className="btn-primary"
                  style={{ opacity: canNext() ? 1 : 0.4 }}
                >
                  Next <ChevronRight size={18} />
                </button>
              ) : (
                <button
                  onClick={() => submitMutation.mutate()}
                  disabled={!canNext() || submitMutation.isPending}
                  className="btn-primary"
                  style={{ opacity: canNext() ? 1 : 0.4 }}
                >
                  {submitMutation.isPending ? "Sending..." : "Send Quote Request"}
                  {!submitMutation.isPending && <ChevronRight size={18} />}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

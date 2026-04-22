
const steps = [
  {
    number: "01",
    title: "Place Your Eggs",
    description:
      "Load your fertilised eggs into the Sere incubator tray. Fits up to 56 eggs at a time.",
  },
  {
    number: "02",
    title: "Set It and Wait",
    description:
      "The incubator automatically controls temperature and humidity. No manual effort required during incubation.",
  },
  {
    number: "03",
    title: "Collect Your Chicks",
    description:
      "In 21 days, your chicks hatch healthy and ready. No travel, no middlemen, no surprises.",
  },
];

export default function Solution() {
  return (
    <section
      className="font-body"
      id="how-it-works"
      style={{ background: "#f1f3f2", padding: "80px 24px 72px", scrollMarginTop: "80px" }}
    >
      <div className="max-w-4xl mx-auto">
        <p className="text-green-700 font-semibold uppercase text-sm tracking-widest mb-2">
          How Sere Works
        </p>
        <h2 className="font-display font-bold mb-3" style={{ fontSize: "30px", color: "#1a2e1a" }}>
          Hatch eggs at home — in 3 simple steps
        </h2>
        <p className="mb-8 leading-relaxed" style={{ fontSize: "18px", color: "#4a6a4a", maxWidth: "520px", lineHeight: "1.7" }}>
          No training needed. No technical knowledge required. If you can plug
          in a device and set a timer, you can use Sere.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="flex flex-col gap-3">
              <span className="text-5xl font-black text-amber-300 leading-none">
                {step.number}
              </span>
              <h3 className="font-semibold mb-1" style={{ fontSize: "18px", color: "#1a2e1a" }}>{step.title}</h3>
              <p style={{ fontSize: "15px", color: "#4a6a4a", lineHeight: "1.65" }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-amber-50 border border-amber-200 rounded-xl p-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <span className="text-3xl"><i class="fa-solid fa-temperature-high"  style={{ color: "#2d6a2d" }}></i></span>
          <p className="text-stone-700 text-md leading-relaxed">
            <strong>Auto temperature control</strong> — Sere keeps the inside
            at exactly the right warmth throughout the 21-day cycle. Even during
            power cuts, it holds temperature for up to 4 hours.
          </p>
        </div>
      </div>
    </section>
  );
}

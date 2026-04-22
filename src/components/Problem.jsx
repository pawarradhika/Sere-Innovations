const problems = [
  { icon: <i class="fa-solid fa-circle-exclamation" style={{ color: "#2d6a2d" }}></i>, heading: "Chicks die before they hatch", detail: "Bad weather and temperature changes cause eggs to fail — farmers lose money without knowing why." },
  { icon: <i class="fa-solid fa-circle-exclamation" style={{ color: "#2d6a2d" }}></i>, heading: "Buying chicks costs too much", detail: "Purchasing day-old chicks from hatcheries eats into margins. Prices go up every season with no warning." },
  { icon: <i class="fa-solid fa-circle-exclamation" style={{ color: "#2d6a2d" }}></i>, heading: "Hatcheries are far away", detail: "Farmers in rural areas spend hours travelling just to get chicks. By the time they arrive, some are already weak." },
  { icon: <i class="fa-solid fa-circle-exclamation" style={{ color: "#2d6a2d" }}></i>, heading: "No control over your flock size", detail: "When you depend on outside hatcheries, you can't plan ahead. You get what's available — not what you need." },
];

export default function Problem() {
  return (
    <section className="font-body" style={{ background: "#f1f3f2", padding: "80px 24px 72px", scrollMarginTop: "80px" }} id="problem">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-2xl p-10" style={{ background: "#ffffff", border: "1px solid #dde8dd" }}>
          <p className="text-green-700 font-semibold uppercase text-sm tracking-widest mb-2">The Real Problem</p>
          <h2 className="font-display font-bold mb-3" style={{ fontSize: "30px", color: "#1a2e1a" }}>Small farmers lose out — every hatching season</h2>
          <p className="mb-8 leading-relaxed" style={{ fontSize: "18px", color: "#4a6a4a", maxWidth: "520px", lineHeight: "1.7" }}>
            If you raise poultry on a small farm, you've probably faced at least one of these problems. You're not alone.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {problems.map((p) => (
              <div key={p.heading} className="flex gap-4 items-start rounded-xl p-5"
               style={{ background: "#f4faf4", border: "1px solid #d4ead4" }}>
                <span style={{ fontSize: "26px", marginTop: "2px" }}>{p.icon}</span>
                <div>
                  <h3 className="font-semibold mb-1" style={{ fontSize: "18px", color: "#1a2e1a" }}>{p.heading}</h3>
                  <p style={{ fontSize: "15px", color: "#4a6a4a", lineHeight: "1.65" }}>{p.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

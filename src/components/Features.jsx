

const features = [
  {
    icon: <i class="fa-solid fa-battery-full" style={{ color: "#2d6a2d" }}></i>,
    title: "Battery Backup",
    description: "Keeps working up to 4 hours during power cuts — common in rural areas.",
  },
  {
    icon: <i class="fa-solid fa-temperature-high" style={{ color: "#2d6a2d" }}></i>,
    title: "Auto Temperature Control",
    description: "Stays at the right warmth automatically. No manual adjustment needed.",
  },
  {
    icon: <i class="fa-solid fa-droplet" style={{ color: "#2d6a2d" }}></i>,
    title: "Humidity Management",
    description: "Built-in system maintains the right moisture level for healthy hatching.",
  },
  {
    icon: <i class="fa-solid fa-egg" style={{ color: "#2d6a2d" }}></i>,
    title: "Holds 56 Eggs",
    description: "Large enough for a productive batch — small enough for a single household farm.",
  },
  {
    icon: <i class="fa-solid fa-sync" style={{ color: "#2d6a2d" }}></i>,
    title: "Auto Egg Turner",
    description: "Eggs are rotated automatically, mimicking what a hen does naturally.",
  },
  {
    icon: <i class="fa-solid fa-mobile" style={{ color: "#2d6a2d" }}></i>,
    title: "Simple Display",
    description: "Easy-to-read screen shows temperature and days left. No smartphone needed.",
  },
];

export default function Features() {
  return (
    <section className="font-body" style={{ background: "#f1f3f2", padding: "80px 24px 72px", scrollMarginTop: "80px" }} id="features">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-2xl p-10" style={{ background: "#ffffff", border: "1px solid #dde8dd" }}>
          <p className="text-green-700 font-semibold uppercase text-sm tracking-widest mb-2">
            What's Inside
          </p>
          <h2 className="font-display font-bold mb-3" style={{ fontSize: "30px", color: "#1a2e1a" }}>
            Built for the realities of farm life
          </h2>
          <p className="mb-8 leading-relaxed" style={{ fontSize: "18px", color: "#4a6a4a", maxWidth: "520px", lineHeight: "1.7" }}>
            Every feature was designed around what actually happens on a small
            poultry farm — not a lab.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4 items-start rounded-xl p-5"
              style={{ background: "#f4faf4", border: "1px solid #d4ead4" }}>
                <span style={{ fontSize: "26px", marginTop: "2px" }}>{f.icon}</span>
                <div>
                  <h3 className="font-semibold mb-1" style={{ fontSize: "18px", color: "#1a2e1a" }}>{f.title}</h3>
                  <p style={{ fontSize: "15px", color: "#4a6a4a", lineHeight: "1.65" }}>{f.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

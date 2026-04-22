
const benefits = [
  {
    stat: "₹3,000+",
    label: "Saved per batch",
    note: "vs buying day-old chicks from a hatchery",
  },
  {
    stat: "21 Days",
    label: "From egg to chick",
    note: "same as a natural hatch cycle — no faster, no slower",
  },
  {
    stat: "Up to 90%",
    label: "Hatch success rate",
    note: "when eggs are fertile and handled correctly",
  },
  {
    stat: "2–3x",
    label: "Flock growth potential",
    note: "when you hatch your own instead of buying",
  },
];

export default function Benefits() {
  return (
    <section className="bg-green-800 text-white px-5 py-16">
      <div className="max-w-4xl mx-auto">
        <p className="text-green-300 font-semibold uppercase text-sm tracking-widest mb-2">
          What You Gain
        </p>
        <h2 className="text-sm font-semibold mb-3 " style={{ fontSize: "30px", maxWidth: "520px", lineHeight: "1.7" }}>
          Real numbers. Real results.
        </h2>
        <p className="text-green-200 max-w-xl mb-8 leading-relaxed"style={{ fontSize: "18px" }}>
          These aren't guarantees — they're what farmers typically see when they
          switch to hatching their own eggs.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {benefits.map((b) => (
            <div key={b.label} className="flex flex-col gap-1">
              <span className="text-4xl font-black text-amber-300 leading-none">
                {b.stat}
              </span>
              <span className="text-white font-bold text-lg">{b.label}</span>
              <span className="text-green-300 text-md leading-relaxed">
                {b.note}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

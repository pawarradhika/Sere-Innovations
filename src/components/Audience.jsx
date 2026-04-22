
const fits = [
  "You have 20 to 500 birds on your farm",
  "You buy day-old chicks every season from a hatchery",
  "You've lost eggs due to temperature problems before",
  "You want to grow your flock without spending more",
  "You're in a rural area with irregular electricity",
  "You want to hatch at home without any training",
];

const notFits = [
  "Large commercial hatcheries (500+ eggs per cycle)",
  "Farms with 24/7 stable power and temperature control",
  "Farmers who only raise meat birds and don't breed",
];

export default function Audience() {
  return (
    <section className="bg-amber-50 px-5 py-16 border-t border-amber-100">
      <div className="max-w-4xl mx-auto">
        <p className="text-green-700 font-semibold uppercase text-sm tracking-widest mb-2">
          Is Sere Right for You?
        </p>
        <h2 className="font-display font-bold mb-3" style={{ fontSize: "30px", color: "#1a2e1a" }}>
          Sere works best for these farmers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
         
          <div>
            <h3 className="font-bold text-green-800 mb-4 text-lg flex items-center gap-2">
              <span className="text-lg"><i class="fa-solid fa-check text-green-600"></i></span> Good fit
            </h3>
            <ul className="flex flex-col gap-3">
              {fits.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-green-600 mt-0.5 font-bold text-md">
                    <li class="fa-solid fa-check"></li>
                  </span>
                  <span className="text-stone-700 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

             <div>
            <h3 className="font-bold text-stone-500 mb-4 text-lg flex items-center gap-2">
              <span className="text-lg"><i class="fa-solid fa-times text-stone-400"></i></span> Probably not the right fit
            </h3>
            <ul className="flex flex-col gap-3">
              {notFits.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="text-stone-400 mt-0.5 font-bold text-md">
                    <li class="fa-solid fa-xmark"></li>
                  </span>
                  <span className="text-stone-500 text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-md text-stone-400 leading-relaxed border-t border-stone-200 pt-4">
              We'd rather you know upfront than buy something that doesn't suit
              your farm. If you're unsure, give us a call.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

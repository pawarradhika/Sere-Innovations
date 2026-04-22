
export default function CTA() {
  return (
    <section
      className="#f1f3f2 text-stone-900 px-5 py-16 border-t-4 border-amber-400"
      id="cta"
    >
      <div className="max-w-2xl mx-auto text-center">
        <span className="inline-block bg-amber-400 text-stone-900 font-semibold text-md px-3 py-1 rounded-full uppercase tracking-wide mb-5">
          Limited Stock Available
        </span>

        <h2 className="text-lg md:text-4xl font-bold mb-4 leading-tight">
          Start hatching your own chicks this season
        </h2>

        <p className="text-stone-900 mb-4 leading-relaxed text-md">
          One-time cost of <span className="text-stone-900 font-bold">₹10,000</span>. No subscription. No recurring fees.
          Pays for itself after 2–3 hatching cycles.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3 mt-8">
          <a
            href="tel:+91 89988 88811"
            className="bg-amber-400 hover:bg-amber-500 text-stone-900 font-bold px-8 py-4 rounded-lg text-base transition-colors duration-200"
          >
            <li class="fa-solid fa-phone"></li> Call to Order:+91 89988 88811
          </a>
          <a
            href="https://wa.me/+91 89988 88811"
            target="_blank"
            rel="noreferrer"
            className="border border-stone-600 hover:border-stone-400 text-stone-900 font-semibold px-8 py-4 rounded-lg text-base transition-colors duration-200"
          >
            <li class="fa-solid fa-message"></li> Ask on WhatsApp
          </a>
        </div>

        <p className="mt-6 text-sm text-stone-500">
          Free delivery • 1-year warranty • Hindi & local language support
        </p>
      </div>
    </section>
  );
}


export default function Footer() {
  return (
    <footer className="bg-white text-stone-700 px-5 py-10 border-t border-stone-200">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
        <div>
          <p className="text-stone-900 font-semibold text-lg mb-1">
            <i class="fa-solid fa-plant-wilt "style={{ color: "#2d6a2d" }}></i>
              Sere Innovations
          </p>
          <p className="text-stone-600 text-md">
            Helping small poultry farmers hatch smarter.
          </p>
        </div>

        <div className="flex flex-col gap-1 text-sm">
          <p>
            <span className="text-stone-600"><i class="fa-solid fa-phone text-green-800"></i> Call us:</span>{" "}
            <a
              href="tel:+91 89988 88811"
              className="text-green-700 hover:underline font-semibold"
            >
              +91 89988 88811
            </a>
          </p>
          <p>
            <span className="text-stone-600"><i class="fa-solid fa-envelope text-green-800"></i> Email:</span>{" "}
            <a
              href="mailto:poultry@sereinnovations.in"
              className="text-green-700 hover:underline font-semibold"
            >
              poultry@sereinnovations.in
            </a>
          </p>
          <p>
            <span className="text-stone-600"><i class="fa-solid fa-map-marker-alt text-green-800"></i> Based in:</span> Pune,
            Maharashtra, India
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto mt-8 pt-6 border-t border-stone-200 text-xs text-stone-600 text-center">
        © {new Date().getFullYear()} Sere Innovations. Built with care for
        Indian farmers.
      </div>
    </footer>
  );
}

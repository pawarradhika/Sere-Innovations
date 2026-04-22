
const trustPoints = [
  {
    icon: <i class="fa-solid fa-shield-alt text-green-800"></i>,
    title: "1-Year Replacement Warranty",
    body: "If anything stops working within a year of purchase, we replace it. No questions, no hassle.",
  },
  {
    icon:  <i class="fa-solid fa-phone text-green-800"></i>,
    title: "Helpline in Local Languages",
    body: "Our support team speaks Hindi, Marathi, and other regional languages. Call us anytime.",
  },
  {
    icon: <i class="fa-solid fa-people-group text-green-800"></i>,
    title: "Trained Local Partners",
    body: "We work with local agri-dealers and NGOs who can help you set up and get started.",
  },
  {
    icon: <i class="fa-solid fa-truck text-green-800"></i>,
    title: "Delivered to Your Doorstep",
    body: "No need to travel to a city. We deliver directly to your address across rural India.",
  },
];

export default function Trust() {
  return (
    <section className="font-body" style={{ background: "#f1f3f2", padding: "80px 24px 72px", scrollMarginTop: "80px" }} id="trust">
      <div className="max-w-4xl mx-auto">
        <div className="rounded-2xl p-10" style={{ background: "#ffffff", border: "1px solid #dde8dd" }}>
          <p className="text-green-700 font-semibold uppercase text-sm tracking-widest mb-2">
            Our Promise
          </p>
          <h2 className="font-display font-bold mb-3" style={{ fontSize: "30px", color: "#1a2e1a" }}>
            We stand behind every incubator we sell
          </h2>
          <p className="mb-8 leading-relaxed" style={{ fontSize: "18px", color: "#4a6a4a", maxWidth: "520px", lineHeight: "1.7" }}>
            Buying something new for your farm is a big decision. We want to make
            sure you feel confident — before and after your purchase.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {trustPoints.map((t) => (
              <div key={t.title} className="flex gap-4 items-start rounded-xl p-5"
              style={{ background: "#f4faf4", border: "1px solid #d4ead4" }} >
                <span style={{ fontSize: "26px", marginTop: "2px" }}>{t.icon}</span>
                <div>
                  <h3 className="font-semibold mb-1" style={{ fontSize: "18px", color: "#1a2e1a" }}>{t.title}</h3>
                  <p style={{ fontSize: "15px", color: "#4a6a4a", lineHeight: "1.65" }}>
                    {t.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

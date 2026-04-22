import { useState } from "react";

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Problem", href: "#problem"},
    { label: "Solution",href: "#how-it-works"},
    { label: "Features", href: "#features"},
    { label: "Trust", href: "#trust" },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white font-body"
        style={{ borderBottom: "1.5px solid #d1e8d1", boxShadow: "0 2px 10px rgba(0,0,0,0.06)" }}>

        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between" style={{ height: "68px" }}>

        
          <a href="#" className="flex items-center gap-3 no-underline" style={{ textDecoration: "none" }}>
            <div className="flex items-center justify-center rounded-lg"
              style={{ width: "38px", height: "38px", background: "#2d6a2d", fontSize: "19px", flexShrink: 0 }}>
              <i class="fa-solid fa-plant-wilt text-white"></i>
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display font-bold"
                style={{ fontSize: "22px", color: "#1a3d1a", letterSpacing: "-0.02em", fontFamily: "'Playfair Display', serif" }}>
                Sere Innovations
              </span>
              <span style={{ fontSize: "15px", color: "#5a8a5a", letterSpacing: "0.06em", marginTop: "2px" }}>
              Helping farmers hatch their own future
              </span>
            </div>
          </a>
          <nav className="hidden md:flex items-center" style={{ gap: "2px" }}>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}
                style={{fontSize: "15px",fontWeight: "500",color: "#3d5c3d",
                  padding: "8px 15px",borderRadius: "8px",textDecoration: "none",
                  transition: "all 0.15s",fontFamily: "'Inter', sans-serif",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#f0f7f0"; e.currentTarget.style.color = "#1a3d1a"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#3d5c3d"; }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          
          <div className="flex items-center gap-3">
            
            <a href="tel:+918998888811" className="hidden lg:block" style={{ fontSize: "15px", color: "#5a7a5a", fontWeight: "500", fontFamily: "'Inter', sans-serif" }}>
              <i class="fa-solid fa-phone text-green-800"></i> +91 89988 88811
            </a>
            <div className="hidden lg:block" style={{ width: "1px", height: "22px", background: "#d1e8d1" }} />

           <a href="#cta"className="hidden md:inline-block"
              style={{background: "#2d6a2d",color: "#fff",fontSize: "14px",
                fontWeight: "600",padding: "10px 22px",borderRadius: "8px",
                textDecoration: "none",letterSpacing: "0.01em",transition: "background 0.15s",
                fontFamily: "'Inter', sans-serif",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#1f4d1f"}
              onMouseLeave={e => e.currentTarget.style.background = "#2d6a2d"}
            >
              Enquire Now →
            </a>

           
            <button className="md:hidden flex flex-col items-center justify-center rounded-lg"
              onClick={() => setMenuOpen(true)}
              style={{width: "40px", height: "40px",background: "#f4faf4", border: "1px solid #d4ead4",
                cursor: "pointer",gap: "5px",padding: "10px",
              }}
              aria-label="Open menu"
            >
              <span style={{ display: "block", width: "18px", height: "2px", background: "#2d6a2d", borderRadius: "2px" }} />
              <span style={{ display: "block", width: "18px", height: "2px", background: "#2d6a2d", borderRadius: "2px" }} />
              <span style={{ display: "block", width: "12px", height: "2px", background: "#2d6a2d", borderRadius: "2px" }} />
            </button>
          </div>
        </div>
      </header>

      
      {menuOpen && (
        <>
           <div className="fixed inset-0 z-40" style={{ background: "rgba(0,0,0,0.45)" }}
            onClick={() => setMenuOpen(false)}
          />

          <div
            className="fixed top-0 right-0 z-50 flex flex-col"
            style={{width: "280px", height: "100vh", background: "#fff",
              boxShadow: "-4px 0 24px rgba(0,0,0,0.12)",fontFamily: "'Inter', sans-serif",
            }}
            >
            
            <div className="flex items-center justify-between px-6 py-5"
              style={{ borderBottom: "1px solid #e8f0e8" }}>
              <div className="flex items-center gap-2">
                <div style={{ width: "30px", height: "30px", background: "#2d6a2d", borderRadius: "7px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px" }}>
                  <i class="fa-solid fa-plant-wilt text-white"></i>
                </div>
                <span style={{ fontSize: "16px", fontWeight: "700", color: "#1a3d1a", fontFamily: "'Playfair Display', serif" }}>
                  Sere Innovations
                </span>
              </div>
           
              <button
                onClick={() => setMenuOpen(false)}
                style={{
                  width: "32px", height: "32px",background: "#f4faf4",
                  border: "1px solid #d4ead4",borderRadius: "8px",cursor: "pointer",
                  fontSize: "16px",color: "#2d6a2d",display: "flex",
                  alignItems: "center",justifyContent: "center",lineHeight: "1",
                }}
                aria-label="Close menu"
              >
                <li class="fa-solid fa-xmark"></li>
              </button>
            </div>

            
        <nav className="flex flex-col px-4 py-4" style={{ gap: "4px" }}>
              <p style={{ fontSize: "10px", color: "#8aaa8a", letterSpacing: "0.08em", padding: "4px 12px 8px", textTransform: "uppercase", fontWeight: "600" }}>
                Navigate
              </p>
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}
                  style={{
                    fontSize: "15px",fontWeight: "500",color: "#1a3d1a",
                    padding: "12px 16px", borderRadius: "10px",textDecoration: "none",
                    display: "flex",alignItems: "center",justifyContent: "space-between",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = "#f0f7f0"}
                  onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                >
                  {link.label}
                  <span style={{ color: "#5a8a5a", fontSize: "12px" }}>→</span>
                </a>
              ))}
            </nav>

           
            <div className="mt-auto px-4 py-6" style={{ borderTop: "1px solid #e8f0e8" }}>
              <p style={{ fontSize: "12px", color: "#5a7a5a", marginBottom: "12px", textAlign: "center" }}>
               <i class="fa-solid fa-phone text-green-800"></i> +91 89988 88811
              </p>
              <a href="#cta" onClick={() => setMenuOpen(false)}
                style={{
                  display: "block",background: "#2d6a2d",color: "#fff",
                  fontSize: "15px",fontWeight: "600",padding: "14px",
                  borderRadius: "10px",textDecoration: "none",textAlign: "center",
                  letterSpacing: "0.01em",
                }}
              >
                Enquire Now →
              </a>
            </div>
          </div>
        </>
      )}

   
      <section className="bg-amber-50 border- px-5 py-18 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block bg-green-700 text-white text-md font-semibold px-3 py-1 rounded-full mb-5 tracking-wide">
            Built for small poultry farmers
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold text-stone-900 leading-tight mb-5">
            Hatch More Chicks.{" "}
            <span className="text-green-700">Spend Less Money.</span>
          </h1>

          <p className="text-lg text-stone-600 max-w-xl mx-auto mb-8 leading-relaxed">
            Sere's affordable egg incubator lets small poultry farmers hatch eggs
            at home — no middlemen, no waste, no waiting.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="#cta" className="bg-green-700 hover:bg-green-800 text-white font-bold px-7 py-3 rounded-lg transition-colors duration-200"
            >
              Get Your Incubator →
            </a>
            <a href="#how-it-works" className="border-2 border-stone-800  font-semibold px-7 py-3 rounded-lg hover:bg-stone-100 transition-colors duration-200"
            >
              See How It Works
            </a>
          </div>

          <p className="mt-6 text-lg text-stone-500">
            Starting at just{" "}
            <strong className="text-stone-700">₹10,000</strong> — affordable
            for small farms
          </p>
        </div>
      </section>
    </>
  );
}

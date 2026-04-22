import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Features from "./components/Features";
import Benefits from "./components/Benefits";
import Trust from "./components/Trust";
import Audience from "./components/Audience";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="font-body antialiased" style={{ background: "#f1f3f2", color: "#1a2e1a" }}>
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <Benefits />
        <Trust />
        <Audience />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

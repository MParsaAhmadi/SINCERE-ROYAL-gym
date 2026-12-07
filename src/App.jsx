import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Gallery from "./components/Gallery.jsx";
import CtaBand from "./components/CtaBand.jsx";
import Facilities from "./components/Facilities.jsx";
import Membership from "./components/Membership.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import PreviewBanner from "./components/PreviewBanner.jsx";

const dots = Array.from({ length: 16 });

export default function App() {
  return (
    <>
      {/* بک‌گراند پویا و ارگانیک: هاله‌ی چرخان + حباب‌های نوری شناور + ذرات */}
      <div className="bg" aria-hidden="true">
        <div className="bg__aura" />
        <div className="bg__orb o1" />
        <div className="bg__orb o2" />
        <div className="bg__orb o3" />
        <div className="bg__particles">
          {dots.map((_, i) => (
            <span
              key={i}
              style={{
                left: `${(i * 6.3 + 2) % 100}%`,
                animationDuration: `${9 + (i % 6) * 1.6}s`,
                animationDelay: `${(i % 9) * 0.9}s`,
                width: `${(i % 3) + 2}px`,
                height: `${(i % 3) + 2}px`,
              }}
            />
          ))}
        </div>
      </div>

      <ScrollProgress />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Gallery />
        <CtaBand />
        <Facilities />
        <Membership />
        <Contact />
      </main>

      <Footer />

      <PreviewBanner />
    </>
  );
}

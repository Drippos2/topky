import { ArrowDown } from "lucide-react";
import { IMAGES, LOGO_URL } from "../siteData";

export default function Hero({ t }) {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative w-full min-h-screen overflow-hidden flex items-center justify-center"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Počúvadlianske jazero"
          className="w-full h-full object-cover kenburns"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-[#1a2f2b]/85" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10 pt-32 pb-24 text-center">
        <div className="flex justify-center mb-10">
          <div className="w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden bg-white/95 backdrop-blur-md flex items-center justify-center shadow-2xl">
            <img
              src={LOGO_URL}
              alt="Penzión TOPKY"
              className="w-24 h-24 md:w-28 md:h-28 object-contain"
              data-testid="hero-logo"
            />
          </div>
        </div>

        <p
          className="text-white/80 text-[11px] md:text-[12px] tracking-[0.4em] uppercase mb-6 font-medium"
          data-testid="hero-eyebrow"
        >
          {t.hero.eyebrow}
        </p>

        <h1
          className="font-serif text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[1.02] max-w-5xl mx-auto"
          data-testid="hero-title"
        >
          {t.hero.title}
        </h1>

        <p
          className="mt-8 text-white/85 text-base md:text-lg font-light leading-relaxed max-w-2xl mx-auto"
          data-testid="hero-subtitle"
        >
          {t.hero.subtitle}
        </p>

        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://booking.penziontopky.sk/booking/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center justify-center"
            data-testid="hero-cta-primary"
          >
            {t.hero.ctaPrimary}
          </a>
          <button
            onClick={() => scrollTo("gallery")}
            className="btn-secondary"
            data-testid="hero-cta-secondary"
          >
            {t.hero.ctaSecondary}
          </button>
        </div>
      </div>

      {/* Bottom marker */}
      <button
        onClick={() => scrollTo("about")}
        data-testid="hero-scroll-indicator"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 text-white/80 hover:text-white transition-colors"
      >
        <span className="text-[10px] tracking-[0.4em] uppercase">{t.hero.scroll}</span>
        <ArrowDown size={18} className="animate-bounce" />
      </button>
    </section>
  );
}
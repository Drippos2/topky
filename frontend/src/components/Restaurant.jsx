import Reveal from "./Reveal";
import { Clock } from "lucide-react";

export default function Restaurant({ t }) {
  return (
    <section
      id="restaurant"
      data-testid="restaurant-section"
      className="relative bg-[#1a2f2b] text-[#f9f6f0] py-24 md:py-36 overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Video namiesto obrázka */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-lg shadow-xl border-4 border-[#1a2f2b]/20">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/orJEGXdu1CQ"
                title="Penzión Topky - Reštaurácia"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <Reveal>
              <p
                className="eyebrow"
                style={{ color: "#c29b70" }}
                data-testid="restaurant-eyebrow"
              >
                {t.restaurant.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h2
                className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] mt-6 max-w-xl"
                data-testid="restaurant-title"
              >
                {t.restaurant.title}
              </h2>
            </Reveal>
            <Reveal delay={220}>
              <p
                className="mt-8 text-[#dcd6c7] text-base md:text-lg font-light leading-relaxed max-w-xl"
                data-testid="restaurant-text"
              >
                {t.restaurant.text}
              </p>
            </Reveal>
            <Reveal delay={320}>
              <div className="mt-10 flex flex-col sm:flex-row items-start gap-6">
                <a
                  href="/napojovylistok.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center justify-center"
                  data-testid="restaurant-cta-menu"
                >
                  {t.restaurant.cta}
                </a>
                <div
                  className="flex items-start gap-3 text-[#dcd6c7]/80 text-sm font-light max-w-sm"
                  data-testid="restaurant-note"
                >
                  <Clock size={16} className="mt-0.5 flex-shrink-0" />
                  <span className="italic">{t.restaurant.note}</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
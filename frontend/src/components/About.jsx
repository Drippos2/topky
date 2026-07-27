import Reveal from "./Reveal";
import { IMAGES } from "../siteData";

export default function About({ t }) {
  return (
    <section
      id="about"
      data-testid="about-section"
      className="relative bg-[#f9f6f0] py-24 md:py-36"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="eyebrow" data-testid="about-eyebrow">
                {t.about.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h2
                className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#1a2f2b] font-light leading-[1.05] mt-6"
                data-testid="about-title"
              >
                {t.about.title}
              </h2>
            </Reveal>
            <Reveal delay={240}>
              <p
                className="mt-8 text-[#4a5d58] text-base md:text-lg font-light leading-relaxed max-w-2xl"
                data-testid="about-paragraph"
              >
                {t.about.paragraph}
              </p>
            </Reveal>

            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl">
              {t.about.stats.map((s, i) => (
                <Reveal key={s.label} delay={300 + i * 100}>
                  <div data-testid={`about-stat-${i}`}>
                    <div className="font-serif text-4xl md:text-5xl text-[#1a2f2b] font-light leading-none">
                      {s.value}
                    </div>
                    <div className="mt-2 text-[10px] tracking-[0.25em] uppercase text-[#7c8d88] font-semibold">
                      {s.label}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: image */}
          <Reveal className="lg:col-span-5" delay={200}>
            <div className="relative img-zoom aspect-[3/4] w-full">
              <img
                src={IMAGES.about}
                alt={t.about.title}
                className="w-full h-full object-cover"
                data-testid="about-image"
              />
              <div className="absolute -bottom-8 -left-8 hidden lg:block w-32 h-32 border border-[#7a8f82]" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

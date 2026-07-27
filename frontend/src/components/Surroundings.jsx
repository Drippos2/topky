import Reveal from "./Reveal";
import { IMAGES } from "../siteData";
import { Mountain, Snowflake, Landmark } from "lucide-react";

export default function Surroundings({ t }) {
  const icons = [Mountain, Snowflake, Landmark];
  const images = [
    IMAGES.surroundings.summer,
    IMAGES.surroundings.winter,
    IMAGES.surroundings.culture,
  ];

  return (
    <section
      id="surroundings"
      data-testid="surroundings-section"
      className="relative bg-[#f0ebe1] py-24 md:py-36"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="max-w-3xl mb-16">
          <Reveal>
            <p className="eyebrow" data-testid="surroundings-eyebrow">
              {t.surroundings.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1a2f2b] font-light leading-[1.05] mt-6"
              data-testid="surroundings-title"
            >
              {t.surroundings.title}
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {t.surroundings.items.map((item, i) => {
            const Icon = icons[i];
            return (
              <Reveal key={item.title} delay={i * 140}>
                <article
                  className="group relative overflow-hidden aspect-[4/5] md:aspect-[3/4] cursor-default flex flex-col justify-end"
                  data-testid={`surrounding-card-${i}`}
                >
                  <img
                    src={images[i]}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                  />
                  {/* Gradient upravený tak, aby bol text čitateľný aj pri dlhších názvoch */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a2f2b]/90 via-[#1a2f2b]/30 to-transparent" />
                  
                  <div className="relative p-8 flex flex-col justify-end h-full">
                    <Icon size={28} strokeWidth={1.25} className="mb-4 text-[#f9f6f0] opacity-90" />
                    <h3
                      className="font-serif text-2xl md:text-3xl font-light leading-tight text-[#f9f6f0]"
                      data-testid={`surrounding-title-${i}`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-3 text-[#dcd6c7] text-sm md:text-base font-light leading-relaxed"
                      data-testid={`surrounding-text-${i}`}
                    >
                      {item.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
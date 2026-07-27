import Reveal from "./Reveal";
import { IMAGES } from "../siteData";
import { Waves, Flame, Check } from "lucide-react";

export default function Wellness({ t }) {
  return (
    <section
      id="wellness"
      data-testid="wellness-section"
      className="relative bg-[#f9f6f0] py-24 md:py-36"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Reveal>
            <p className="eyebrow justify-center inline-flex" data-testid="wellness-eyebrow">
              {t.wellness.eyebrow}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1a2f2b] font-light leading-[1.05] mt-6"
              data-testid="wellness-title"
            >
              {t.wellness.title}
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* Beach */}
          <Reveal>
            <div
              className="relative group h-full bg-white border border-[#e5dfd3]"
              data-testid="wellness-beach-block"
            >
              <div className="img-zoom aspect-[16/10] w-full">
                <img
                  src={IMAGES.wellness.beach}
                  alt={t.wellness.beach.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-[#214252]/10 flex items-center justify-center">
                    <Waves size={18} className="text-[#214252]" />
                  </span>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-[#7a8f82] font-semibold">
                    Pláž
                  </p>
                </div>
                <h3
                  className="font-serif text-3xl md:text-4xl text-[#1a2f2b] font-light"
                  data-testid="wellness-beach-title"
                >
                  {t.wellness.beach.title}
                </h3>
                <p
                  className="mt-5 text-[#4a5d58] text-base font-light leading-relaxed"
                  data-testid="wellness-beach-text"
                >
                  {t.wellness.beach.text}
                </p>
                <ul className="mt-6 grid grid-cols-2 gap-3">
                  {t.wellness.beach.items.map((item, i) => (
                    <li
                      key={item}
                      data-testid={`wellness-beach-item-${i}`}
                      className="flex items-center gap-2 text-[#1a2f2b] text-sm"
                    >
                      <Check size={14} className="text-[#7a8f82]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Spa */}
          <Reveal delay={180}>
            <div
              className="relative group h-full bg-white border border-[#e5dfd3]"
              data-testid="wellness-spa-block"
            >
              <div className="img-zoom aspect-[16/10] w-full">
                <img
                  src={IMAGES.wellness.sauna}
                  alt={t.wellness.spa.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 md:p-10">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-10 h-10 rounded-full bg-[#c29b70]/15 flex items-center justify-center">
                    <Flame size={18} className="text-[#c29b70]" />
                  </span>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-[#7a8f82] font-semibold">
                    Wellness
                  </p>
                </div>
                <h3
                  className="font-serif text-3xl md:text-4xl text-[#1a2f2b] font-light"
                  data-testid="wellness-spa-title"
                >
                  {t.wellness.spa.title}
                </h3>
                <p
                  className="mt-5 text-[#4a5d58] text-base font-light leading-relaxed"
                  data-testid="wellness-spa-text"
                >
                  {t.wellness.spa.text}
                </p>
                <ul className="mt-6 grid grid-cols-2 gap-3">
                  {t.wellness.spa.items.map((item, i) => (
                    <li
                      key={item}
                      data-testid={`wellness-spa-item-${i}`}
                      className="flex items-center gap-2 text-[#1a2f2b] text-sm"
                    >
                      <Check size={14} className="text-[#c29b70]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

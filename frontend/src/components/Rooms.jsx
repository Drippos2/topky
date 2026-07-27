import Reveal from "./Reveal";
import { IMAGES } from "../siteData";
import { ArrowUpRight, Info } from "lucide-react";

export default function Rooms({ t }) {
  const images = [
    IMAGES.rooms.single,
    IMAGES.rooms.double,
    IMAGES.rooms.family,
    IMAGES.rooms.maisonette,
  ];

  return (
    <section
      id="rooms"
      data-testid="rooms-section"
      className="relative bg-[#f0ebe1] py-24 md:py-36"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">
          <div className="max-w-3xl">
            <Reveal>
              <p className="eyebrow" data-testid="rooms-eyebrow">
                {t.rooms.eyebrow}
              </p>
            </Reveal>
            <Reveal delay={120}>
              <h2
                className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1a2f2b] font-light leading-[1.05] mt-6"
                data-testid="rooms-title"
              >
                {t.rooms.title}
              </h2>
            </Reveal>
          </div>
          <Reveal delay={200} className="max-w-md">
            <p
              className="text-[#4a5d58] text-base font-light leading-relaxed"
              data-testid="rooms-subtitle"
            >
              {t.rooms.subtitle}
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-16">
          {t.rooms.items.map((room, i) => (
            <Reveal key={room.name} delay={i * 120}>
              <div
                className="group flex flex-col gap-5"
                data-testid={`room-card-${i}`}
              >
                <div className="img-zoom aspect-[4/3] w-full">
                  <img
                    src={images[i]}
                    alt={room.name}
                    className="w-full h-full object-cover"
                    data-testid={`room-image-${i}`}
                  />
                </div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] tracking-[0.28em] uppercase text-[#7a8f82] font-semibold">
                      {room.tag}
                    </p>
                    <h3
                      className="font-serif text-3xl md:text-4xl text-[#1a2f2b] font-light mt-2"
                      data-testid={`room-name-${i}`}
                    >
                      {room.name}
                    </h3>
                  </div>
                  <ArrowUpRight
                    size={28}
                    strokeWidth={1}
                    className="text-[#1a2f2b] mt-2 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
                <p
                  className="text-[#4a5d58] text-[15px] font-light leading-relaxed max-w-lg"
                  data-testid={`room-desc-${i}`}
                >
                  {room.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={300}>
          <div
            className="mt-20 flex items-center gap-3 text-[#7c8d88] text-sm font-light italic"
            data-testid="rooms-pets-note"
          >
            <Info size={16} />
            <span>{t.rooms.petsNote}</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { useState } from "react";
import Reveal from "./Reveal";
import { GALLERY_CATEGORIES } from "../siteData";
import { X } from "lucide-react";

export default function Gallery({ t }) {
  const [activeCategory, setActiveCategory] = useState("exterier");
  const [activeLightbox, setActiveLightbox] = useState(null);

  // Bezpečné získanie prekladov s fallbackom na statický objekt, ak by t.gallery chýbalo
  const categoryLabels = t?.gallery?.galleryCategories || {
    exterier: "Exteriér",
    restaurant: "Reštaurácia",
    eventyjedloranajky: "Eventy a Strava",
    jednolozkova: "Jednolôžková izba",
    dvojlozkova: "Dvojlôžková izba",
    dvojlozkovasvyhladom: "Dvojlôžková s výhľadom",
    dvojlozkovaviacmiestna: "Dvojlôžková viac miestna",
    trojlozkova: "Trojlôžková izba",
    mezonetvoblakoch: "Mezonet v oblakoch",
    konferencnamiestnost: "Konferenčná Miestnosť",
    plaz: "Pláž",
    saunavyrivka: "Sauna a Vírivka",
    doprava: "Doprava",
  };

  const currentImages = GALLERY_CATEGORIES[activeCategory] || [];

  return (
    <section
      id="gallery"
      data-testid="gallery-section"
      className="relative bg-[#f9f6f0] py-24 md:py-36"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Úvodné texty */}
        <div className="max-w-3xl mb-14">
          <Reveal>
            <p className="eyebrow" data-testid="gallery-eyebrow">
              {t?.gallery?.eyebrow || "Galéria"}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <h2
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1a2f2b] font-light leading-[1.05] mt-6"
              data-testid="gallery-title"
            >
              {t?.gallery?.title || "Galéria"}
            </h2>
          </Reveal>
          <Reveal delay={220}>
            <p
              className="mt-5 text-[#7c8d88] text-sm md:text-base font-light italic"
              data-testid="gallery-subtitle"
            >
              {t?.gallery?.subtitle || ""}
            </p>
          </Reveal>
        </div>

        {/* Dynamické Filtre */}
        <Reveal delay={300}>
          <div className="flex flex-wrap gap-2 mb-12 pb-4 border-b border-[#1a2f2b]/10">
            {Object.keys(GALLERY_CATEGORIES).map((key) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-4 py-2 text-xs md:text-sm font-medium rounded-full transition-all duration-300 ${
                  activeCategory === key
                    ? "bg-[#1a2f2b] text-[#f9f6f0] shadow-md"
                    : "bg-[#1a2f2b]/5 text-[#1a2f2b] hover:bg-[#1a2f2b]/10"
                }`}
              >
                {categoryLabels[key] || key}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Mriežka s fotkami - TU JE PRIDANÝ GRID PRE SPRÁVNE PORADIE */}
        <div 
          className="gallery grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" 
          data-testid="gallery-grid"
        >
          {currentImages.map((src, i) => (
            <Reveal key={`${src}-${i}`} delay={i * 30} className="item">
              <button
                onClick={() => setActiveLightbox(src)}
                data-testid={`gallery-item-${i}`}
                className="block w-full img-zoom group text-left"
                aria-label={`Photo ${i + 1}`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-zinc-100">
                  <img
                    src={src}
                    alt={`Penzión TOPKY - ${categoryLabels[activeCategory] || activeCategory} - ${i + 1}`}
                    className="w-full h-full object-cover shadow-sm hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
              </button>
            </Reveal>
          ))}
        </div>

        {/* Poistka pre prázdnu zložku */}
        {currentImages.length === 0 && (
          <p className="text-center text-[#7c8d88] italic py-12">
            V tejto kategórii zatiaľ nie sú žiadne fotografie.
          </p>
        )}
      </div>

      {/* Lightbox */}
      {activeLightbox && (
        <div
          onClick={() => setActiveLightbox(null)}
          className="fixed inset-0 z-[100] bg-[#1a2f2b]/95 flex items-center justify-center p-4 backdrop-blur-md cursor-zoom-out"
        >
          <button
            onClick={() => setActiveLightbox(null)}
            className="absolute top-6 right-6 text-[#f9f6f0] hover:text-[#c29b70] transition-colors"
            aria-label="Close"
          >
            <X size={32} />
          </button>
          <img
            src={activeLightbox}
            alt="Zväčšený náhľad"
            className="max-w-full max-h-[90vh] object-contain rounded"
          />
        </div>
      )}
    </section>
  );
}
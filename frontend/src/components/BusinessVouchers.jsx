import Reveal from "./Reveal";
import { IMAGES } from "../siteData";
import { Users, MonitorSmartphone, Maximize2, Presentation, Ticket, FileCheck } from "lucide-react";

export default function BusinessVouchers({ t }) {
  const icons = [Maximize2, Users, MonitorSmartphone, Presentation];

  return (
    <>
      {/* Business */}
      <section
        id="business"
        data-testid="business-section"
        className="relative bg-[#f9f6f0] py-24 md:py-36"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <Reveal className="lg:col-span-6">
              <div className="img-zoom aspect-[4/3] w-full">
                <img
                  src={IMAGES.business}
                  alt={t.business.title}
                  className="w-full h-full object-cover"
                  data-testid="business-image"
                />
              </div>
            </Reveal>
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow" data-testid="business-eyebrow">
                  {t.business.eyebrow}
                </p>
              </Reveal>
              <Reveal delay={120}>
                <h2
                  className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#1a2f2b] font-light leading-[1.05] mt-6"
                  data-testid="business-title"
                >
                  {t.business.title}
                </h2>
              </Reveal>
              <Reveal delay={220}>
                <p
                  className="mt-6 text-[#4a5d58] text-base md:text-lg font-light leading-relaxed max-w-xl"
                  data-testid="business-text"
                >
                  {t.business.text}
                </p>
              </Reveal>
              <Reveal delay={320}>
                <div className="mt-10 grid grid-cols-2 gap-6 max-w-xl">
                  {t.business.bullets.map((b, i) => {
                    const Icon = icons[i];
                    return (
                      <div
                        key={b}
                        data-testid={`business-bullet-${i}`}
                        className="flex items-start gap-3"
                      >
                        <span className="w-10 h-10 border border-[#1a2f2b]/20 flex items-center justify-center flex-shrink-0">
                          <Icon size={16} className="text-[#1a2f2b]" strokeWidth={1.4} />
                        </span>
                        <span className="text-[#1a2f2b] text-sm font-medium pt-2">
                          {b}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Vouchers */}
      <section
        data-testid="vouchers-section"
        className="relative bg-[#214252] text-[#f9f6f0] py-20 md:py-28 overflow-hidden"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-2">
              <div className="flex lg:justify-center">
                <span className="w-20 h-20 rounded-full border border-[#c29b70] flex items-center justify-center">
                  <Ticket size={28} className="text-[#c29b70]" strokeWidth={1.25} />
                </span>
              </div>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={120}>
              <p
                className="eyebrow"
                style={{ color: "#c29b70" }}
                data-testid="vouchers-eyebrow"
              >
                {t.vouchers.eyebrow}
              </p>
              <h2
                className="font-serif text-3xl md:text-4xl lg:text-5xl font-light leading-tight mt-4"
                data-testid="vouchers-title"
              >
                {t.vouchers.title}
              </h2>
              <p
                className="mt-5 text-[#dcd6c7] text-base font-light leading-relaxed max-w-2xl"
                data-testid="vouchers-text"
              >
                {t.vouchers.text}
              </p>
            </Reveal>
            <Reveal className="lg:col-span-3" delay={240}>
              <div className="flex items-center gap-3 text-[#dcd6c7]">
                <FileCheck size={20} className="text-[#c29b70]" />
                <span className="text-sm font-light">{t.footer.invoices}</span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

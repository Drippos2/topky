import Reveal from "./Reveal";
import { LOGO_URL, CONTACT } from "../siteData";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Footer({ t }) {
  return (
    <footer
      id="contact"
      data-testid="footer-section"
      className="relative bg-[#1a2f2b] text-[#f9f6f0] pt-24 md:pt-32 pb-10"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Top: logo + tagline */}
        <Reveal>
          <div className="flex flex-col items-center text-center mb-16 gap-6">
            <span className="w-28 h-28 rounded-full overflow-hidden bg-[#f9f6f0] flex items-center justify-center">
              <img
                src={LOGO_URL}
                alt="Penzión TOPKY"
                className="w-22 h-22 object-contain"
                style={{ width: "5.5rem", height: "5.5rem" }}
                data-testid="footer-logo"
              />
            </span>
            <div>
              <h2 className="font-serif text-4xl md:text-5xl font-light">
                {CONTACT.name}
              </h2>
              <p className="mt-2 text-[#dcd6c7] text-sm font-light tracking-[0.2em] uppercase">
                {t.footer.tagline}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="divider-line opacity-30 mb-14" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Address */}
          <Reveal>
            <div data-testid="footer-address">
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#c29b70] font-semibold mb-4">
                {t.footer.address}
              </p>
              <div className="flex items-start gap-3 text-[#dcd6c7] text-sm font-light leading-relaxed">
                <MapPin size={16} className="mt-1 flex-shrink-0 text-[#7a8f82]" />
                <span>{CONTACT.address}</span>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-map-link"
                className="mt-4 inline-block text-[12px] tracking-[0.22em] uppercase text-[#c29b70] hover:text-[#f9f6f0] transition-colors"
              >
                {t.footer.openMap}
              </a>
            </div>
          </Reveal>

          {/* Hours */}
          <Reveal delay={120}>
            <div data-testid="footer-hours">
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#c29b70] font-semibold mb-4">
                {t.footer.reception}
              </p>
              <div className="flex items-start gap-3 text-[#dcd6c7] text-sm font-light leading-relaxed">
                <Clock size={16} className="mt-1 flex-shrink-0 text-[#7a8f82]" />
                <div>
                  <p>{t.footer.hours}</p>
                  <p className="mt-3">
                    <span className="text-[#f9f6f0]">{t.footer.checkin}:</span>{" "}
                    {t.footer.checkinTime}
                  </p>
                  <p>
                    <span className="text-[#f9f6f0]">{t.footer.checkout}:</span>{" "}
                    {t.footer.checkoutTime}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contacts */}
          <Reveal delay={200}>
            <div data-testid="footer-contacts">
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#c29b70] font-semibold mb-4">
                {t.footer.contacts}
              </p>
              <div className="space-y-3 text-sm font-light">
                <a
                  href={`mailto:${CONTACT.receptionEmail}`}
                  data-testid="footer-reception-email"
                  className="flex items-center gap-3 text-[#dcd6c7] hover:text-[#f9f6f0] transition-colors"
                >
                  <Mail size={14} className="text-[#7a8f82]" />
                  <span>{CONTACT.receptionEmail}</span>
                </a>
                <a
                  href={`mailto:${CONTACT.reservationsEmail}`}
                  data-testid="footer-reservations-email"
                  className="flex items-center gap-3 text-[#dcd6c7] hover:text-[#f9f6f0] transition-colors"
                >
                  <Mail size={14} className="text-[#7a8f82]" />
                  <span>
                    {CONTACT.reservationsEmail}
                    <span className="block text-[10px] tracking-[0.22em] uppercase text-[#7c8d88] mt-0.5">
                      {t.footer.reservations}
                    </span>
                  </span>
                </a>
                <a
                  href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
                  data-testid="footer-phone"
                  className="flex items-center gap-3 text-[#dcd6c7] hover:text-[#f9f6f0] transition-colors"
                >
                  <Phone size={14} className="text-[#7a8f82]" />
                  <span>{CONTACT.phone}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Management */}
          <Reveal delay={300}>
            <div data-testid="footer-management">
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#c29b70] font-semibold mb-4">
                {t.footer.management}
              </p>
              <p className="text-[#f9f6f0] text-sm font-medium">{CONTACT.managerName}</p>
              <p className="text-[#7c8d88] text-xs mt-1">{t.footer.managerRole}</p>
              <a
                href={`tel:${CONTACT.managerPhone.replace(/\s/g, "")}`}
                data-testid="footer-manager-phone"
                className="mt-3 flex items-center gap-3 text-[#dcd6c7] text-sm font-light hover:text-[#f9f6f0] transition-colors"
              >
                <Phone size={14} className="text-[#7a8f82]" />
                <span>{CONTACT.managerPhone}</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Billing */}
        <Reveal delay={400}>
          <div
            data-testid="footer-billing"
            className="mt-16 pt-10 border-t border-[#f9f6f0]/10"
          >
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#c29b70] font-semibold mb-3">
              {t.footer.billing}
            </p>
            <p className="text-[#dcd6c7] text-sm font-light leading-relaxed">
              {CONTACT.billing.name} &nbsp;·&nbsp; IČO: {CONTACT.billing.ico}{" "}
              &nbsp;·&nbsp; {CONTACT.billing.register}
            </p>
          </div>
        </Reveal>

        {/* Bottom row */}
        <div className="mt-14 flex flex-col md:flex-row items-center justify-between gap-4 text-[#7c8d88] text-xs">
          <p data-testid="footer-rights">{t.footer.rights}</p>
          <p>{CONTACT.website}</p>
        </div>
      </div>
    </footer>
  );
}

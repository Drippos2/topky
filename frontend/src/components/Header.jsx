import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { LOGO_URL } from "../siteData";
import { languages } from "../i18n";

const FLAGS = {
  sk: "https://flagcdn.com/sk.svg",
  en: "https://flagcdn.com/gb.svg",
  de: "https://flagcdn.com/de.svg",
};
const LANG_LABELS = { sk: "SK", en: "EN", de: "DE" };

export default function Header({ t, lang, setLang }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "about", label: t.nav.about },
    { id: "rooms", label: t.nav.rooms },
    { id: "restaurant", label: t.nav.restaurant },
    { id: "wellness", label: t.nav.wellness },
    { id: "surroundings", label: t.nav.surroundings },
    { id: "gallery", label: t.nav.gallery },
    { id: "contact", label: t.nav.contact },
  ];

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#f9f6f0]/90 backdrop-blur-xl border-b border-[#e5dfd3]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between h-20 md:h-24">
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "top")}
          data-testid="header-logo"
          className="flex items-center gap-3 group"
        >
          <span
            className={`w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden flex items-center justify-center transition-all duration-500 ${
              scrolled ? "bg-white" : "bg-white/95 backdrop-blur-md"
            }`}
          >
            <img
              src={LOGO_URL}
              alt="Penzión TOPKY"
              className="w-11 h-11 md:w-12 md:h-12 object-contain"
            />
          </span>
          <span
            className={`hidden sm:flex flex-col leading-tight transition-colors duration-500 ${
              scrolled ? "text-[#1a2f2b]" : "text-white"
            }`}
          >
            <span className="font-serif text-xl tracking-tight">Penzión TOPKY</span>
            <span className="text-[10px] tracking-[0.3em] uppercase opacity-80">
              Počúvadlianske jazero
            </span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => handleNavClick(e, l.id)}
              data-testid={`nav-link-${l.id}`}
              className={`text-[12px] tracking-[0.18em] uppercase font-medium transition-colors duration-300 ${
                scrolled
                  ? "text-[#1a2f2b] hover:text-[#214252]"
                  : "text-white/90 hover:text-white"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-4">
          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              data-testid="language-switcher-button"
              className={`flex items-center gap-2 text-[12px] tracking-[0.22em] uppercase font-semibold transition-colors duration-300 ${
                scrolled ? "text-[#1a2f2b]" : "text-white"
              }`}
            >
              <img
                src={FLAGS[lang]}
                alt={lang}
                className="w-6 h-4 object-cover border border-white/20 shadow-sm"
              />
              {LANG_LABELS[lang]}
              <ChevronDown size={14} />
            </button>
            {langOpen && (
              <div
                className="absolute right-0 mt-3 bg-white border border-[#e5dfd3] shadow-lg min-w-[140px]"
                data-testid="language-switcher-menu"
              >
                {languages.map((l) => (
                  <button
                    key={l}
                    onClick={() => {
                      setLang(l);
                      setLangOpen(false);
                    }}
                    data-testid={`language-option-${l}`}
                    className={`flex items-center gap-3 w-full text-left px-4 py-2.5 text-[12px] tracking-[0.22em] uppercase font-medium transition-colors ${
                      lang === l
                        ? "bg-[#1a2f2b] text-[#f9f6f0]"
                        : "text-[#1a2f2b] hover:bg-[#f0ebe1]"
                    }`}
                  >
                    <img
                      src={FLAGS[l]}
                      alt={l}
                      className="w-6 h-4 object-cover border border-black/10"
                    />
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setOpen((v) => !v)}
            data-testid="mobile-menu-toggle"
            className={`lg:hidden transition-colors duration-300 ${
              scrolled ? "text-[#1a2f2b]" : "text-white"
            }`}
            aria-label="Menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          className="lg:hidden bg-[#f9f6f0] border-t border-[#e5dfd3]"
          data-testid="mobile-menu"
        >
          <nav className="px-6 py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={(e) => handleNavClick(e, l.id)}
                data-testid={`mobile-nav-link-${l.id}`}
                className="text-[14px] tracking-[0.2em] uppercase font-medium text-[#1a2f2b]"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

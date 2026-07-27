import { useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { translations, defaultLang } from "./i18n";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Rooms from "./components/Rooms";
import Restaurant from "./components/Restaurant";
import Wellness from "./components/Wellness";
import Surroundings from "./components/Surroundings";
import BusinessVouchers from "./components/BusinessVouchers";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

function Landing() {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return defaultLang;
    const stored = window.localStorage.getItem("topky-lang");
    return stored && translations[stored] ? stored : defaultLang;
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem("topky-lang", lang);
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const t = translations[lang] || translations[defaultLang];

  return (
    <div className="App" data-testid="app-root">
      <Header t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <About t={t} />
        <Rooms t={t} />
        <Restaurant t={t} />
        <Wellness t={t} />
        <Surroundings t={t} />
        <Gallery t={t} />
        <BusinessVouchers t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="*" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// Centralized site data (logo, images, contact)
export const LOGO_URL =
  "https://customer-assets.emergentagent.com/job_6519e557-269e-4938-ae14-69e2921b4a07/artifacts/857evp5l_logo.jpg";

export const IMAGES = {
  hero: "https://images.pexels.com/photos/5041299/pexels-photo-5041299.jpeg",
  
  about: "/galeria/11-2ex.jpg",          
  rooms: {
    single: "/jednolozkova/1.jpg",
    double: "/dvojlozkova/3-1.jpg",
    family: "/trojlozkova/4-1.jpg",
    maisonette: "/mezonetvoblakoch/5-1.jpg",
  },
  
  // Reštaurácia - upravené estetické fotky
  restaurant: "/eventyjedloranajky/8-18.jpeg",   
  restaurant2: "/eventyjedloranajky/8-5.jpeg",   
  
  wellness: {
    sauna: "/saunavyrivka/10-1.jpg",
    beach: "/plaz/9-1.jpg",
  },
  
  // Okolie - prepojené na novú zložku /kulturyturistika/
  surroundings: {
    summer: "/kulturyturistika/turistika.jpg",
    winter: "/galeria/11-6ex.jpg", // Zimnú fotku si zatiaľ ponechávame z galérie
    culture: "/kulturyturistika/kultury.JPG",
  },
  
  business: "/konferencnamiestnost/1.jpg", 
};

// Automaticky vygenerované kategórie presne podľa reality v public zložkách
export const GALLERY_CATEGORIES = {
  restaurant: Array.from({ length: 70 }, (_, i) => `/galeria/11-${i + 1}.jpg`),
  doprava: Array.from({ length: 7 }, (_, i) => `/galeria/11-${i + 1}dop.jpeg`),
  
  // 1. Najskôr 13 nových .webp fotiek (1 až 13), 2. Až potom staré zimné fotky
  exterier: [
    ...Array.from({ length: 13 }, (_, i) => `/galeria/${i + 1}.webp`),
    ...Array.from({ length: 11 }, (_, i) => `/galeria/11-${i + 1}ex.jpg`)
  ],

  jednolozkova: Array.from({ length: 8 }, (_, i) => `/jednolozkova/${i + 1}.jpg`),

  dvojlozkova: Array.from({ length: 15 }, (_, i) => `/dvojlozkova/3-${i + 1}.jpg`),
  dvojlozkovasvyhladom: Array.from({ length: 8 }, (_, i) => `/dvojlozkovasvyhladom/${i + 1}.jpg`),
  dvojlozkovaviacmiestna: Array.from({ length: 8 }, (_, i) => `/dvojlozkovaviacmiestna/${i + 1}.jpg`),

  trojlozkova: Array.from({ length: 9 }, (_, i) => `/trojlozkova/4-${i + 1}.jpg`),
  mezonetvoblakoch: Array.from({ length: 44 }, (_, i) => `/mezonetvoblakoch/5-${i + 1}.jpg`),
  
  konferencnamiestnost: Array.from({ length: 7 }, (_, i) => `/konferencnamiestnost/${i + 1}.jpg`),

  plaz: Array.from({ length: 55 }, (_, i) => `/plaz/9-${i + 1}.jpg`),
  saunavyrivka: Array.from({ length: 22 }, (_, i) => `/saunavyrivka/10-${i + 1}.jpg`),

  eventyjedloranajky: Array.from({ length: 82 }, (_, i) => {
    const id = i + 1;
    if (id === 1) return `/eventyjedloranajky/8-1.png`;

    const jpegIds = [
      5, 6, 7, 8, 9, 10, 11, 12,
      15, 16, 17, 18,
      21, 26, 27,
      32, 33, 34,
      39, 40,
      43, 45,
      50, 51, 52, 53, 54, 55,
      58, 59, 60,
      62, 63, 64, 65, 66,
      73, 74, 75
    ];

    if (jpegIds.includes(id)) {
      return `/eventyjedloranajky/8-${id}.jpeg`;
    }
    return `/eventyjedloranajky/8-${id}.jpg`;
  }),
};

export const CONTACT = {
  name: "Penzión TOPKY",
  address: "Počúvadlianske jazero 199, 969 01 Banská Štiavnica",
  receptionEmail: "penziontopky@gmail.com",
  reservationsEmail: "ubytovanietopky@gmail.com",
  phone: "+421 908 588 996",
  managerName: "Mgr. Martina Lauková",
  managerPhone: "+421 902 261 160",
  billing: {
    name: "Dalibor Suchánek – Penzión TOPKY",
    ico: "41601840",
    register:
      "Živnostenský register Okresného úradu Žiar nad Hronom, č. 340-20742",
  },
  website: "www.penziontopky.sk",
};
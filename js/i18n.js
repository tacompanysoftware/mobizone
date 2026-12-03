/* Mobizone — FR / EN / AR dictionary and language switcher */
(function () {
  const DICT = {
  "fr": {
    "nav.home": "Accueil",
    "nav.showcase": "Galerie",
    "nav.about": "À propos",
    "nav.contact": "Contact",
    "brand.tag": "Smartphones et accessoires à Jijel",
    "a11y.menu": "Ouvrir le menu",
    "a11y.nav": "Navigation principale",
    "a11y.lang": "Langue",
    "a11y.skip": "Aller au contenu",
    "t.index": "Mobizone — Smartphones et accessoires à Jijel",
    "t.showcase": "Galerie — Mobizone",
    "t.about": "À propos — Mobizone",
    "t.contact": "Contact — Mobizone",
    "d.index": "Mobizone, boutique de smartphones et d’accessoires à Jijel (wilaya 18) : iPhone, Samsung Galaxy et accessoires.",
    "d.showcase": "Photos de la boutique Mobizone à Jijel et de quelques-uns de ses iPhone et Samsung Galaxy.",
    "d.about": "Mobizone, boutique de smartphones et d’accessoires à Jijel, repérable à son enseigne MZ orange et blanche.",
    "d.contact": "Téléphone, adresse, Google Maps, Facebook et Instagram de Mobizone à Jijel.",
    "hero.title": "iPhone, Samsung et accessoires à Jijel",
    "hero.text": "Mobizone vous accueille à Jijel (wilaya 18) avec une sélection de smartphones iPhone et Samsung Galaxy, et des accessoires.",
    "hero.cta1": "Voir la galerie",
    "call": "Appeler",
    "shop.title": "En boutique",
    "iph.t": "iPhone",
    "iph.d": "Plusieurs modèles et coloris d’iPhone, présentés avec leurs boîtes.",
    "sam.t": "Samsung Galaxy",
    "sam.d": "Des Samsung Galaxy, dont le Galaxy S25 Ultra.",
    "acc.t": "Accessoires",
    "acc.d": "Des accessoires pour smartphone, exposés en vitrine.",
    "cta.title": "Passez nous voir à Jijel",
    "cta.text": "Les appareils sont exposés en boutique : venez les découvrir.",
    "cta.map": "Voir l’itinéraire",
    "sc.title": "Galerie",
    "sc.text": "La boutique et quelques-uns de ses appareils.",
    "c1": "La boutique Mobizone, à Jijel",
    "c2": "iPhone rose, tenus en éventail",
    "c3": "Galaxy S25 Ultra et sa boîte",
    "c4": "iPhone Pro devant leurs boîtes",
    "c5": "Appareils alignés sur un comptoir en verre",
    "lb.close": "Fermer",
    "ab.title": "À propos de Mobizone",
    "ab.p1": "Mobizone est une boutique de smartphones et d’accessoires à Jijel (wilaya 18), repérable à son enseigne MZ orange et blanche.",
    "ab.p2": "On y trouve des iPhone, des Samsung Galaxy et des accessoires pour smartphone.",
    "ab.list": "Ce que vous trouverez",
    "ab.visit": "Venir à la boutique",
    "ab.visitText": "RQ46+P58, Jijel. Appelez-nous au 0550 35 14 17 ou ouvrez l’itinéraire sur Google Maps.",
    "ct.title": "Nous trouver",
    "ct.text": "Appelez-nous, écrivez-nous sur Facebook ou Instagram, ou passez à la boutique.",
    "ct.phoneL": "Téléphone",
    "ct.addrL": "Adresse",
    "ct.addr": "RQ46+P58, Jijel, Algérie",
    "ct.mapsN": "Itinéraire et informations pratiques",
    "ct.fbN": "Notre page",
    "ct.igN": "Notre compte",
    "ct.mapTitle": "Mobizone sur Google Maps",
    "ft.nav": "Navigation",
    "ft.find": "Nous trouver",
    "ft.rights": "Tous droits réservés.",
    "alt.front": "Devanture de la boutique Mobizone avec l’enseigne MZ, de nuit",
    "alt.pink": "Cinq iPhone roses tenus en éventail",
    "alt.s25": "Samsung Galaxy S25 Ultra bleu à côté de sa boîte",
    "alt.pro": "Trois iPhone Pro devant leurs boîtes",
    "alt.counter": "Smartphones alignés sur un comptoir en verre"
  },
  "en": {
    "nav.home": "Home",
    "nav.showcase": "Gallery",
    "nav.about": "About",
    "nav.contact": "Contact",
    "brand.tag": "Smartphones and accessories in Jijel",
    "a11y.menu": "Open menu",
    "a11y.nav": "Main navigation",
    "a11y.lang": "Language",
    "a11y.skip": "Skip to content",
    "t.index": "Mobizone — Smartphones and accessories in Jijel",
    "t.showcase": "Gallery — Mobizone",
    "t.about": "About — Mobizone",
    "t.contact": "Contact — Mobizone",
    "d.index": "Mobizone, a smartphone and accessories shop in Jijel (wilaya 18): iPhone, Samsung Galaxy and accessories.",
    "d.showcase": "Photos of the Mobizone shop in Jijel and some of its iPhone and Samsung Galaxy phones.",
    "d.about": "Mobizone, a smartphone and accessories shop in Jijel, recognisable by its orange and white MZ sign.",
    "d.contact": "Phone number, address, Google Maps, Facebook and Instagram for Mobizone in Jijel.",
    "hero.title": "iPhone, Samsung and accessories in Jijel",
    "hero.text": "Mobizone welcomes you in Jijel (wilaya 18) with a selection of iPhone and Samsung Galaxy smartphones, and accessories.",
    "hero.cta1": "View the gallery",
    "call": "Call",
    "shop.title": "In the shop",
    "iph.t": "iPhone",
    "iph.d": "Several iPhone models and colours, shown with their boxes.",
    "sam.t": "Samsung Galaxy",
    "sam.d": "Samsung Galaxy phones, including the Galaxy S25 Ultra.",
    "acc.t": "Accessories",
    "acc.d": "Smartphone accessories, displayed in the window.",
    "cta.title": "Come and see us in Jijel",
    "cta.text": "The phones are on display in the shop: come and have a look.",
    "cta.map": "Get directions",
    "sc.title": "Gallery",
    "sc.text": "The shop and some of its phones.",
    "c1": "The Mobizone shop in Jijel",
    "c2": "Pink iPhones held in a fan",
    "c3": "Galaxy S25 Ultra and its box",
    "c4": "iPhone Pro in front of their boxes",
    "c5": "Phones lined up on a glass counter",
    "lb.close": "Close",
    "ab.title": "About Mobizone",
    "ab.p1": "Mobizone is a smartphone and accessories shop in Jijel (wilaya 18), recognisable by its orange and white MZ sign.",
    "ab.p2": "You will find iPhone, Samsung Galaxy and smartphone accessories.",
    "ab.list": "What you will find",
    "ab.visit": "Visit the shop",
    "ab.visitText": "RQ46+P58, Jijel. Call us on 0550 35 14 17 or open the directions on Google Maps.",
    "ct.title": "Find us",
    "ct.text": "Call us, message us on Facebook or Instagram, or drop by the shop.",
    "ct.phoneL": "Phone",
    "ct.addrL": "Address",
    "ct.addr": "RQ46+P58, Jijel, Algeria",
    "ct.mapsN": "Directions and practical information",
    "ct.fbN": "Our page",
    "ct.igN": "Our account",
    "ct.mapTitle": "Mobizone on Google Maps",
    "ft.nav": "Navigation",
    "ft.find": "Find us",
    "ft.rights": "All rights reserved.",
    "alt.front": "Mobizone shopfront with the MZ sign, at night",
    "alt.pink": "Five pink iPhones held in a fan",
    "alt.s25": "Blue Samsung Galaxy S25 Ultra next to its box",
    "alt.pro": "Three iPhone Pro phones in front of their boxes",
    "alt.counter": "Smartphones lined up on a glass counter"
  },
  "ar": {
    "nav.home": "الرئيسية",
    "nav.showcase": "المعرض",
    "nav.about": "من نحن",
    "nav.contact": "تواصل معنا",
    "brand.tag": "هواتف ذكية وإكسسوارات في جيجل",
    "a11y.menu": "فتح القائمة",
    "a11y.nav": "القائمة الرئيسية",
    "a11y.lang": "اللغة",
    "a11y.skip": "انتقل إلى المحتوى",
    "t.index": "Mobizone — هواتف ذكية وإكسسوارات في جيجل",
    "t.showcase": "المعرض — Mobizone",
    "t.about": "من نحن — Mobizone",
    "t.contact": "تواصل معنا — Mobizone",
    "d.index": "Mobizone متجر للهواتف الذكية والإكسسوارات في جيجل (الولاية 18): آيفون وسامسونج جالاكسي وإكسسوارات.",
    "d.showcase": "صور متجر Mobizone في جيجل وبعض هواتف آيفون وسامسونج جالاكسي.",
    "d.about": "Mobizone متجر للهواتف الذكية والإكسسوارات في جيجل، يُعرف بلافتة MZ البرتقالية والبيضاء.",
    "d.contact": "هاتف وعنوان Mobizone في جيجل وروابط خرائط جوجل وفيسبوك وإنستغرام.",
    "hero.title": "آيفون وسامسونج وإكسسوارات في جيجل",
    "hero.text": "تستقبلكم Mobizone في جيجل (الولاية 18) بتشكيلة من هواتف آيفون وسامسونج جالاكسي وإكسسوارات الهاتف.",
    "hero.cta1": "تصفّح المعرض",
    "call": "اتصل",
    "shop.title": "في المتجر",
    "iph.t": "آيفون",
    "iph.d": "عدة طرازات وألوان من آيفون، معروضة مع علبها.",
    "sam.t": "سامسونج جالاكسي",
    "sam.d": "هواتف سامسونج جالاكسي، من بينها Galaxy S25 Ultra.",
    "acc.t": "الإكسسوارات",
    "acc.d": "إكسسوارات للهواتف الذكية معروضة في الواجهة.",
    "cta.title": "زورونا في جيجل",
    "cta.text": "الأجهزة معروضة داخل المتجر: تعالوا لاكتشافها.",
    "cta.map": "عرض المسار",
    "sc.title": "المعرض",
    "sc.text": "المتجر وبعض أجهزته.",
    "c1": "متجر Mobizone في جيجل",
    "c2": "آيفون وردي اللون",
    "c3": "Galaxy S25 Ultra مع علبته",
    "c4": "آيفون برو أمام علبها",
    "c5": "أجهزة مصفوفة على طاولة زجاجية",
    "lb.close": "إغلاق",
    "ab.title": "عن Mobizone",
    "ab.p1": "Mobizone متجر للهواتف الذكية والإكسسوارات في جيجل (الولاية 18)، يُعرف بلافتة MZ البرتقالية والبيضاء.",
    "ab.p2": "تجدون فيه هواتف آيفون وسامسونج جالاكسي وإكسسوارات الهاتف.",
    "ab.list": "ما ستجدونه",
    "ab.visit": "زيارة المتجر",
    "ab.visitText": "RQ46+P58، جيجل. اتصلوا بنا على 0550 35 14 17 أو افتحوا المسار على خرائط جوجل.",
    "ct.title": "كيف تجدوننا",
    "ct.text": "اتصلوا بنا، أو راسلونا على فيسبوك وإنستغرام، أو مرّوا على المتجر.",
    "ct.phoneL": "الهاتف",
    "ct.addrL": "العنوان",
    "ct.addr": "RQ46+P58، جيجل، الجزائر",
    "ct.mapsN": "المسار والمعلومات العملية",
    "ct.fbN": "صفحتنا",
    "ct.igN": "حسابنا",
    "ct.mapTitle": "Mobizone على خرائط جوجل",
    "ft.nav": "التنقل",
    "ft.find": "كيف تجدوننا",
    "ft.rights": "جميع الحقوق محفوظة.",
    "alt.front": "واجهة متجر Mobizone بلافتة MZ ليلًا",
    "alt.pink": "خمسة هواتف آيفون وردية مفرودة على شكل مروحة",
    "alt.s25": "هاتف Samsung Galaxy S25 Ultra أزرق بجانب علبته",
    "alt.pro": "ثلاثة هواتف آيفون برو أمام علبها",
    "alt.counter": "هواتف ذكية مصفوفة على طاولة زجاجية"
  }
};
  const KEY = "mz-lang";
  let lang = "fr";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved && DICT[saved]) lang = saved;
    else if (/^ar/i.test(navigator.language)) lang = "ar";
    else if (/^en/i.test(navigator.language)) lang = "en";
  } catch (e) {}

  const t = (k) => (DICT[lang] && DICT[lang][k]) || DICT.fr[k] || k;

  function apply() {
    const root = document.documentElement, page = root.dataset.page;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-alt]").forEach((el) => { el.alt = t(el.dataset.i18nAlt); });
    document.querySelectorAll("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); });
    document.title = t("t." + page);
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = t("d." + page);
    document.querySelectorAll(".lang button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest(".lang button");
    if (!b || !DICT[b.dataset.lang]) return;
    lang = b.dataset.lang;
    try { localStorage.setItem(KEY, lang); } catch (err) {}
    apply();
  });

  window.MZ = { t, apply };
  document.addEventListener("DOMContentLoaded", apply);
})();

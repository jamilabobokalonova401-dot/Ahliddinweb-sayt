(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.AtelierI18n = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const STORAGE_KEY = "atelier_alden_lang";
  const SUPPORTED_LANGS = ["uz", "ru"];
  const DEFAULT_LANG = "uz";

  const SHARED = {
    uz: {
      brand: "Atelier Alden",
      skip: "Asosiy qismga o‘tish",
      langSwitcherLabel: "Tilni tanlash",
      langUz: "O‘zbekcha",
      langRu: "Русский",
      nav: {
        primaryLabel: "Asosiy navigatsiya",
        openMenu: "Navigatsiya menyusini ochish",
        closeMenu: "Navigatsiya menyusini yopish",
        dialogLabel: "Navigatsiya",
        sectionsLabel: "Portfolio bo‘limlari",
        home: "Bosh sahifa",
        work: "Loyihalar va buyurtmalar",
        materials: "Materiallar kutubxonasi",
        practice: "Amaliyot va jarayon",
        about: "Biz haqimizda",
        inquiries: "Bog‘lanish",
        bookConsultation: "Maslahatga yozilish",
        backSelected: "Tanlangan loyihalar"
      },
      footer: {
        directoryLabel: "Pastki menyu",
        colCommissions: "Loyihalar",
        selected: "Tanlanganlar",
        selectedWork: "Tanlangan ishlar",
        caseStudies: "Loyiha monografiyalari",
        materiality: "Materiallar",
        spatialProcess: "Fazo jarayoni",
        colStudio: "Studiya",
        aboutMarienna: "Marienna haqida",
        practice: "Amaliyot",
        materialLibrary: "Materiallar kutubxonasi",
        editorialHome: "Bosh sahifa",
        colConnect: "Aloqa",
        inquiries: "So‘rov yuborish",
        backToTop: "Yuqoriga qaytish",
        copyEmail: "Emailni nusxalash",
        newsletterHeading: "Monografiya xabarlari",
        emailLabel: "Elektron pochta manzilingiz",
        emailPlaceholder: "Elektron pochta manzilingiz",
        subscribeLabel: "Studiya xabarlariga obuna bo‘lish",
        socialLabel: "Ijtimoiy tarmoqlar",
        emailInvalid: "Iltimos, obuna bo‘lish uchun to‘g‘ri elektron pochta manzilini kiriting.",
        emailSubscribed: "{email} obuna qilindi — mavsumiy studiya xabarlari va loyiha monografiyalari tez orada yuboriladi.",
        emailCopied: "{email} nusxalandi — yangi me’moriy loyihalar bo‘yicha murojaatlaringizni kutamiz.",
        socialCopied: "{platform}: {handle} (nusxalandi)",
        inquireFocus: "Loyiha mavjudligi va studiya eslatmalarini olish uchun yuqoriga elektron pochtangizni kiriting."
      },
      meta: {
        index: {
          title: "Atelier Alden — Marienna Alden interyer me’morchiligi va fazo dizayni",
          description: "Marienna Alden rahbarligidagi interyer me’morchiligi va fazo dizayni studiyasi: tosh, yog‘och va tabiiy yorug‘lik bilan shakllantirilgan turar joylar, mehmonxona va madaniy makonlar.",
          ogTitle: "Atelier Alden — Interyer me’morchiligi va fazo dizayni",
          ogDescription: "Tabiiy tosh, mualliflik yog‘och ishlari va kun yorug‘ligi uyg‘unligidagi sokin turar joylar hamda jamoat makonlari."
        },
        work: {
          title: "Loyihalar va buyurtmalar — Atelier Alden interyer me’morchiligi",
          description: "Marienna Alden tomonidan Janubiy Kaliforniya, Kioto va Milanda amalga oshirilgan interyer me’morchiligi monografiyalari va loyihalar."
        },
        materials: {
          title: "Materiallar kutubxonasi — Atelier Alden interyer me’morchiligi",
          description: "Marienna Alden tanlagan me’moriy materiallar va pardozlar kutubxonasi: ohakli suvoq, silliqlangan travertin, quritilgan yog‘och va patina metallar."
        },
        practice: {
          title: "Amaliyot va fazo jarayoni — Atelier Alden interyer me’morchiligi",
          description: "Atelier Alden’ning me’moriy falsafasi, studiya yo‘nalishlari va olti bosqichli fazo loyihalash uslubiyati."
        },
        about: {
          title: "Biz haqimizda — Marienna Alden | Atelier Alden interyer me’morchiligi",
          description: "Interyer me’mori Marienna Alden’ning amaliyoti, fazo falsafasi, me’moriy yo‘nalishlari va studiya arxivi."
        },
        inquiries: {
          title: "Bog‘lanish — Atelier Alden interyer me’morchiligi",
          description: "Santa-Barbara, Los-Anjeles va butun dunyo bo‘ylab turar joy, mehmonxona yoki tarixiy restavratsiya loyihasini Atelier Alden bilan boshlang."
        },
        caseStudy: {
          title: "{title} — Monografiya | Atelier Alden",
          description: "Atelier Alden tomonidan tayyorlangan interyer me’morchiligi monografiyasi: fazo rejalashtirish, tabiiy tosh tanlash, maxsus mebelsozlik va yorug‘lik muvozanati."
        }
      }
    },
    ru: {
      brand: "Atelier Alden",
      skip: "Перейти к основному содержанию",
      langSwitcherLabel: "Выбор языка",
      langUz: "O‘zbekcha",
      langRu: "Русский",
      nav: {
        primaryLabel: "Основная навигация",
        openMenu: "Открыть меню навигации",
        closeMenu: "Закрыть меню навигации",
        dialogLabel: "Навигация",
        sectionsLabel: "Разделы портфолио",
        home: "Главная",
        work: "Проекты и заказы",
        materials: "Библиотека материалов",
        practice: "Практика и процесс",
        about: "О студии",
        inquiries: "Контакты",
        bookConsultation: "Записаться на консультацию",
        backSelected: "Избранные проекты"
      },
      footer: {
        directoryLabel: "Нижняя навигация",
        colCommissions: "Проекты",
        selected: "Избранное",
        selectedWork: "Избранные работы",
        caseStudies: "Монографии проектов",
        materiality: "Материалы",
        spatialProcess: "Процесс работы",
        colStudio: "Студия",
        aboutMarienna: "О Мариенне",
        practice: "Практика",
        materialLibrary: "Библиотека материалов",
        editorialHome: "Главная страница",
        colConnect: "Связь",
        inquiries: "Запросы",
        backToTop: "Наверх",
        copyEmail: "Скопировать email",
        newsletterHeading: "Выпуски монографий",
        emailLabel: "Ваш адрес электронной почты",
        emailPlaceholder: "Ваш адрес электронной почты",
        subscribeLabel: "Подписаться на рассылку студии",
        socialLabel: "Социальные сети",
        emailInvalid: "Пожалуйста, введите корректный адрес электронной почты для подписки.",
        emailSubscribed: "Адрес {email} подписан — сезонные заметки студии и монографии проектов уже в пути.",
        emailCopied: "Адрес {email} скопирован — мы рады новым архитектурным обращениям.",
        socialCopied: "{platform}: {handle} (скопировано)",
        inquireFocus: "Введите ваш email выше, чтобы получить информацию о графике проектов и заметки студии."
      },
      meta: {
        index: {
          title: "Atelier Alden — Архитектура интерьеров и пространственный дизайн Мариенны Олден",
          description: "Студия архитектуры интерьеров и пространственного дизайна под руководством Мариенны Олден: жилые резиденции, гостеприимство и культурные пространства из камня, дерева и дневного света.",
          ogTitle: "Atelier Alden — Архитектура интерьеров и пространственный дизайн",
          ogDescription: "Спокойные резиденции, пространства гостеприимства и культурные залы из природного камня, авторской столярки и естественного света."
        },
        work: {
          title: "Проекты и заказы — Atelier Alden Архитектура интерьеров",
          description: "Избранные монографии и реализованные проекты Мариенны Олден в Южной Калифорнии, Киото и Милане."
        },
        materials: {
          title: "Библиотека материалов — Atelier Alden Архитектура интерьеров",
          description: "Архитектурная библиотека отделок и материалов Мариенны Олден: известковая штукатурка, шлифованный травертин, камерное дерево и патинированные металлы."
        },
        practice: {
          title: "Практика и процесс — Atelier Alden Архитектура интерьеров",
          description: "Архитектурная философия, направления студии и шестиэтапная методология пространственного проектирования Atelier Alden."
        },
        about: {
          title: "О студии — Мариенна Олден | Atelier Alden Архитектура интерьеров",
          description: "Заметки о практике, пространственная философия, архитектурные дисциплины и студийный архив Мариенны Олден."
        },
        inquiries: {
          title: "Контакты — Atelier Alden Архитектура интерьеров",
          description: "Начните частный жилой, гостиничный или реставрационный проект с Atelier Alden в Санта-Барбаре, Лос-Анджелесе и по всему миру."
        },
        caseStudy: {
          title: "{title} — Монография | Atelier Alden",
          description: "Архитектурная монография Atelier Alden: планировочные решения, выбор природного камня, авторская столярка и световая композиция."
        }
      }
    }
  };

  function normalizeLang(value) {
    if (typeof value !== "string") return null;
    const clean = value.trim().toLowerCase();
    if (clean === "uz" || clean.startsWith("uz-")) return "uz";
    if (clean === "ru" || clean.startsWith("ru-")) return "ru";
    return null;
  }

  function resolveInitialLang(search, stored) {
    if (search) {
      try {
        const params = new URLSearchParams(search);
        const fromQuery = normalizeLang(params.get("lang"));
        if (fromQuery) return fromQuery;
      } catch (e) {
        // ignore invalid query string
      }
    }
    const fromStorage = normalizeLang(stored);
    if (fromStorage) return fromStorage;
    return DEFAULT_LANG;
  }

  function format(template, vars) {
    if (typeof template !== "string") return "";
    if (!vars) return template;
    return template.replace(/\{(\w+)\}/g, function (_, key) {
      return vars[key] !== undefined && vars[key] !== null ? String(vars[key]) : "";
    });
  }

  function readStorage() {
    try {
      return typeof window !== "undefined" && window.localStorage
        ? window.localStorage.getItem(STORAGE_KEY)
        : null;
    } catch (e) {
      return null;
    }
  }

  function writeStorage(lang) {
    try {
      if (typeof window !== "undefined" && window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, lang);
      }
    } catch (e) {
      // ignore storage errors
    }
  }

  let currentLang =
    typeof window !== "undefined"
      ? resolveInitialLang(window.location.search, readStorage())
      : DEFAULT_LANG;

  const listeners = new Set();

  function getLang() {
    return currentLang;
  }

  function getShared(lang) {
    return SHARED[normalizeLang(lang) || currentLang] || SHARED[DEFAULT_LANG];
  }

  function syncDocumentLang(lang) {
    if (typeof document !== "undefined" && document.documentElement) {
      document.documentElement.lang = lang;
      document.documentElement.setAttribute("data-lang", lang);
    }
  }

  function setMeta(metaObj) {
    if (typeof document === "undefined" || !metaObj) return;
    if (metaObj.title) document.title = metaObj.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc && metaObj.description) desc.setAttribute("content", metaObj.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && (metaObj.ogTitle || metaObj.title)) {
      ogTitle.setAttribute("content", metaObj.ogTitle || metaObj.title);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc && (metaObj.ogDescription || metaObj.description)) {
      ogDesc.setAttribute("content", metaObj.ogDescription || metaObj.description);
    }
  }

  function updateSwitcherStates() {
    if (typeof document === "undefined") return;
    document.querySelectorAll(".lang-switch-btn").forEach(function (btn) {
      const target = btn.getAttribute("data-set-lang");
      const active = target === currentLang;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.classList.toggle("is-active", active);
    });
    const shared = getShared(currentLang);
    document.querySelectorAll(".lang-switch").forEach(function (el) {
      el.setAttribute("aria-label", shared.langSwitcherLabel);
    });
  }

  function setLang(nextLang, options) {
    const resolved = normalizeLang(nextLang) || DEFAULT_LANG;
    const changed = resolved !== currentLang;
    currentLang = resolved;
    writeStorage(resolved);
    syncDocumentLang(resolved);
    updateSwitcherStates();
    if (changed || (options && options.force)) {
      listeners.forEach(function (fn) {
        try {
          fn(resolved);
        } catch (err) {
          console.error("i18n listener error:", err);
        }
      });
    }
    return resolved;
  }

  function onLangChange(fn) {
    listeners.add(fn);
    return function () {
      listeners.delete(fn);
    };
  }

  function injectLangStyles() {
    if (typeof document === "undefined") return;
    if (document.getElementById("atelier-i18n-styles")) return;
    const style = document.createElement("style");
    style.id = "atelier-i18n-styles";
    style.textContent = [
      ":root {",
      "  --font-archivo: 'Archivo', 'Roboto Condensed', 'Nimbus Sans Narrow', 'Liberation Sans Narrow', sans-serif;",
      "  --font-italic-serif: 'Instrument Serif', 'Cormorant Garamond', 'Nimbus Roman', Georgia, serif;",
      "}",
      ".lang-switch {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  height: 48px;",
      "  padding: 4px;",
      "  border-radius: 999px;",
      "  background-color: #1C1C1C;",
      "  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28);",
      "  pointer-events: auto;",
      "  flex-shrink: 0;",
      "  gap: 2px;",
      "}",
      ".lang-switch-btn {",
      "  height: 40px;",
      "  min-width: 44px;",
      "  padding: 0 13px;",
      "  border-radius: 999px;",
      "  border: none;",
      "  background: transparent;",
      "  color: rgba(255, 255, 255, 0.62);",
      "  font-family: var(--font-sans, 'Inter', sans-serif);",
      "  font-size: 13px;",
      "  font-weight: 500;",
      "  letter-spacing: 0.04em;",
      "  cursor: pointer;",
      "  display: inline-flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  transition: background-color 180ms ease, color 180ms ease, transform 140ms ease;",
      "  line-height: 1;",
      "}",
      ".lang-switch-btn:hover {",
      "  color: #FFFFFF;",
      "}",
      ".lang-switch-btn:active {",
      "  transform: scale(0.96);",
      "}",
      ".lang-switch-btn.is-active {",
      "  background-color: #F5F5F3;",
      "  color: #121212;",
      "}",
      ".lang-switch-dialog {",
      "  box-shadow: none;",
      "  border: 1px solid #2F2F2F;",
      "  background-color: #181818;",
      "  height: 40px;",
      "  padding: 3px;",
      "}",
      ".lang-switch-dialog .lang-switch-btn {",
      "  height: 32px;",
      "  min-width: 42px;",
      "  padding: 0 12px;",
      "  font-size: 12px;",
      "}",
      ".nav-dialog-head-row {",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  width: 100%;",
      "  gap: 12px;",
      "}",
      "html[lang='ru'] .hero-headline .italic-span,",
      "html[lang='ru'] .italic-accent,",
      "html[lang='ru'] .italic-emphasis,",
      "html[lang='ru'] .italic-span {",
      "  font-family: 'Cormorant Garamond', 'Instrument Serif', Georgia, serif;",
      "  font-style: italic;",
      "}",
      "html[lang='ru'] .hero-headline,",
      "html[lang='ru'] .case-title-line,",
      "html[lang='ru'] .about-display-word {",
      "  font-family: 'Roboto Condensed', 'Archivo', 'Nimbus Sans Narrow', sans-serif;",
      "}",
      "@media (max-width: 767px) {",
      "  .lang-switch {",
      "    height: 44px;",
      "    padding: 3px;",
      "  }",
      "  .lang-switch-btn {",
      "    height: 38px;",
      "    min-width: 38px;",
      "    padding: 0 10px;",
      "    font-size: 12px;",
      "  }",
      "  .site-nav-actions {",
      "    gap: 8px !important;",
      "  }",
      "  .nav-about-btn {",
      "    padding: 0 18px !important;",
      "    font-size: 14px !important;",
      "  }",
      "}",
      "body.thumb-mode .lang-switch { display: none !important; }"
    ].join("\n");
    document.head.appendChild(style);
  }

  function createSwitcherElement(extraClass) {
    const shared = getShared(currentLang);
    const wrap = document.createElement("div");
    wrap.className = "lang-switch" + (extraClass ? " " + extraClass : "");
    wrap.setAttribute("role", "group");
    wrap.setAttribute("aria-label", shared.langSwitcherLabel);

    ["uz", "ru"].forEach(function (code) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lang-switch-btn" + (code === currentLang ? " is-active" : "");
      btn.setAttribute("data-set-lang", code);
      btn.setAttribute("aria-pressed", code === currentLang ? "true" : "false");
      btn.setAttribute("title", code === "uz" ? "O‘zbekcha" : "Русский");
      btn.textContent = code.toUpperCase();
      btn.addEventListener("click", function () {
        setLang(code);
      });
      wrap.appendChild(btn);
    });
    return wrap;
  }

  function mountLangSwitchers() {
    if (typeof document === "undefined") return;
    injectLangStyles();

    const actions = document.querySelector(".site-nav-actions");
    if (actions && !actions.querySelector(".lang-switch")) {
      actions.insertBefore(createSwitcherElement(""), actions.firstChild);
    }

    const dialogHead = document.querySelector(".nav-dialog-head");
    if (dialogHead && !dialogHead.querySelector(".lang-switch")) {
      const closeBtn = dialogHead.querySelector(".nav-dialog-close");
      dialogHead.classList.add("nav-dialog-head-row");
      const switcher = createSwitcherElement("lang-switch-dialog");
      if (closeBtn) {
        dialogHead.insertBefore(switcher, closeBtn);
      } else {
        dialogHead.appendChild(switcher);
      }
    }
  }

  function applyCommonChrome(pageKey) {
    if (typeof document === "undefined") return;
    const shared = getShared(currentLang);
    syncDocumentLang(currentLang);
    if (pageKey && shared.meta[pageKey]) {
      setMeta(shared.meta[pageKey]);
    }

    // Header nav
    const primaryNav = document.querySelector(".site-nav-actions");
    if (primaryNav) primaryNav.setAttribute("aria-label", shared.nav.primaryLabel);

    const menuBtn = document.getElementById("nav-menu-btn");
    if (menuBtn) {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-label", expanded ? shared.nav.closeMenu : shared.nav.openMenu);
    }

    const headerAboutLink = document.querySelector(".site-nav-actions .nav-about-btn");
    if (headerAboutLink) {
      const href = headerAboutLink.getAttribute("href") || "";
      if (href.indexOf("about.html") !== -1) {
        headerAboutLink.textContent = shared.nav.about;
      } else if (href.indexOf("index.html") !== -1) {
        headerAboutLink.textContent = shared.nav.home;
      }
    }

    const backLink = document.querySelector(".site-back-link span:last-child");
    if (backLink) backLink.textContent = shared.nav.backSelected;

    // Nav dialog
    const dialog = document.getElementById("nav-menu-dialog");
    if (dialog) dialog.setAttribute("aria-label", shared.nav.dialogLabel);
    const closeBtn = document.getElementById("nav-dialog-close");
    if (closeBtn) closeBtn.setAttribute("aria-label", shared.nav.closeMenu);
    const dialogNav = dialog ? dialog.querySelector("nav") : null;
    if (dialogNav) dialogNav.setAttribute("aria-label", shared.nav.sectionsLabel);

    const navLabels = [
      ["index.html", shared.nav.home],
      ["work.html", shared.nav.work],
      ["materials.html", shared.nav.materials],
      ["practice.html", shared.nav.practice],
      ["about.html", shared.nav.about],
      ["inquiries.html", shared.nav.inquiries]
    ];
    document.querySelectorAll(".nav-dialog-link").forEach(function (link) {
      const href = link.getAttribute("href") || "";
      const labelEl = link.querySelector(".nav-dialog-label");
      if (!labelEl) return;
      for (let i = 0; i < navLabels.length; i++) {
        if (href.indexOf(navLabels[i][0]) !== -1) {
          labelEl.textContent = navLabels[i][1];
          break;
        }
      }
    });

    const dialogCta = document.querySelector(".nav-dialog-cta span");
    if (dialogCta) dialogCta.textContent = shared.nav.bookConsultation;

    // Footer (index, work, materials, practice, inquiries)
    const footerNav = document.querySelector(".footer-nav-cols");
    if (footerNav) {
      footerNav.setAttribute("aria-label", shared.footer.directoryLabel);
      const headings = footerNav.querySelectorAll(".footer-col-heading");
      if (headings[0]) headings[0].textContent = shared.footer.colCommissions;
      if (headings[1]) headings[1].textContent = shared.footer.colStudio;
      if (headings[2]) headings[2].textContent = shared.footer.colConnect;

      const cols = footerNav.querySelectorAll("div");
      if (cols[0]) {
        const links0 = cols[0].querySelectorAll(".footer-col-link");
        if (links0[0]) links0[0].textContent = pageKey === "index" ? shared.footer.selected : shared.footer.selectedWork;
        if (links0[1]) links0[1].textContent = shared.footer.caseStudies;
        if (links0[2]) links0[2].textContent = shared.footer.materiality;
        if (links0[3]) links0[3].textContent = shared.footer.spatialProcess;
      }
      if (cols[1]) {
        const links1 = cols[1].querySelectorAll(".footer-col-link");
        if (links1[0]) links1[0].textContent = shared.footer.aboutMarienna;
        if (links1[1]) links1[1].textContent = shared.footer.practice;
        if (links1[2]) {
          links1[2].textContent = pageKey === "index" ? shared.footer.materialLibrary : shared.footer.editorialHome;
        }
      }
      if (cols[2]) {
        const links2 = cols[2].querySelectorAll(".footer-col-link");
        if (links2[0]) links2[0].textContent = shared.footer.inquiries;
        if (links2[1]) links2[1].textContent = shared.footer.backToTop;
        if (links2[2]) links2[2].textContent = shared.footer.copyEmail;
      }
    }

    const newsHeading = document.getElementById("footer-heading");
    if (newsHeading) newsHeading.textContent = shared.footer.newsletterHeading;
    const emailLabel = document.querySelector('label[for="footer-email"]');
    if (emailLabel) emailLabel.textContent = shared.footer.emailLabel;
    const emailInput = document.getElementById("footer-email");
    if (emailInput) emailInput.setAttribute("placeholder", shared.footer.emailPlaceholder);
    const submitBtn = document.querySelector(".footer-submit");
    if (submitBtn) submitBtn.setAttribute("aria-label", shared.footer.subscribeLabel);
    const socials = document.querySelector(".footer-socials");
    if (socials) socials.setAttribute("aria-label", shared.footer.socialLabel);

    updateSwitcherStates();
  }

  function init(pageKey) {
    if (typeof document !== "undefined") {
      syncDocumentLang(currentLang);
      mountLangSwitchers();
      applyCommonChrome(pageKey);
    }
    return currentLang;
  }

  return {
    STORAGE_KEY: STORAGE_KEY,
    SUPPORTED_LANGS: SUPPORTED_LANGS,
    DEFAULT_LANG: DEFAULT_LANG,
    SHARED: SHARED,
    normalizeLang: normalizeLang,
    resolveInitialLang: resolveInitialLang,
    format: format,
    getLang: getLang,
    getShared: getShared,
    setLang: setLang,
    setMeta: setMeta,
    onLangChange: onLangChange,
    mountLangSwitchers: mountLangSwitchers,
    applyCommonChrome: applyCommonChrome,
    init: init
  };
});

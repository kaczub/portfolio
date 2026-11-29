(() => {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const safeStore = {
    get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
    set(key, val) { try { localStorage.setItem(key, val); } catch (_) {} }
  };

  const EN = {
    "skip": "Skip to content",
    "navLabel": "Main navigation",
    "nav.profile": "profile",
    "nav.achievements": "achievements",
    "nav.projects": "projects",
    "nav.photo": "photography",
    "nav.gear": "gear",
    "nav.contact": "contact",
    "bar.lang": "Language",
    "bar.menu": "menu",
    "hero.aka": "aka",
    "hero.lede": "8th-grade student, into computer science and photography. Here: projects, achievements, photos from events, and what I am working on now.",
    "hero.ctaAchievements": "achievements",
    "hero.ctaWrite": "write",
    "hero.scroll": "Scroll to profile",
    "status.label": "status",
    "status.place.l": "city",
    "status.place.v": "Jarosław, Poland",
    "status.study.l": "study",
    "status.study.v": "grade 8 · OIJ 2026/27",
    "status.photo.l": "photography",
    "portrait.alt": "Kamil Buczak with a camera at night",
    "about.title": "profile",
    "about.note": "computer science · photography",
    "about.p1": "I am in 8th grade in Jarosław. Computer science and photography are my two main directions.",
    "about.p2": "I am learning algorithms, Python and HTML/CSS/JS. I have been photographing events for three years: concerts, festivals and local events. I work with bands and at events.",
    "about.p3": "This year I am preparing for the Junior Informatics Olympiad and the regional computer science competition. In 2026 I was a finalist of the regional subject competition.",
    "about.p4": "I completed the “Baszta” patrol leader course and I am currently a patrol leader in the 1st Jarosław Scout Troop “Pościg”. I keep picking up new hobbies, most recently drones and amateur radio.",
    "about.nowTitle": "now",
    "about.now1": "OIJ + regional competition: preparation 2026/27",
    "about.now2": "Portfolio: new events",
    "about.now3": "NixOS + nix-darwin: tidying up",
    "about.learnTitle": "learning",
    "about.learn1": "Python: learning",
    "about.learn2": "HTML / CSS / JS: learning",
    "about.skillsTitle": "competencies",
    "about.skill1": "Drone A1/A3",
    "about.skill2": "Linux: 3 years",
    "about.skill3": "Event photography: 3 years",
    "ach.title": "achievements",
    "ach.note": "sorted by rank → result → year",
    "ach.group.regional": "regional",
    "ach.group.national": "national",
    "ach.group.county": "county",
    "ach.count.regional": "1 entry",
    "ach.count.national": "5 entries",
    "ach.count.county": "2 entries",
    "ach.r1.title": "Regional computer science competition",
    "ach.r1.detail": "Podkarpackie region · 2025/26",
    "ach.r1.result": "finalist",
    "ach.r2.title": "OLIMPUS: English",
    "ach.r2.detail": "national subject olympiad · grade 7 · winter session",
    "ach.r2.result": "laureate · 7th",
    "ach.r3.title": "Orzeł Informatyczny",
    "ach.r3.detail": "school year 2023/24",
    "ach.r3.result": "laureate · 7th",
    "ach.r4.title": "OLIMPUS: English",
    "ach.r4.detail": "grade 4 · winter session",
    "ach.r4.result": "laureate · 5th",
    "ach.r5.title": "Mówiące Obrazki: „Mówię o… ekologii”",
    "ach.r5.detail": "computer graphics · grades 4–6 · „Ekologiczny komiks”",
    "ach.r5.result": "2nd place",
    "ach.r6.title": "Nie marnuj żywności: Żywność to wartość",
    "ach.r6.detail": "comic competition · distinction",
    "ach.r6.result": "distinction",
    "ach.r7.title": "I Ty możesz być autorem książki",
    "ach.r7.detail": "literary competition · grades 4–6",
    "ach.r7.result": "2nd place",
    "ach.r8.title": "Moja miejscowość za 100 lat",
    "ach.r8.detail": "history and art competition",
    "ach.r8.result": "distinction",
    "ach.foot": "In progress: OIJ 2026/27.",
    "status.live": "in progress",
    "projects.title": "projects",
    "projects.note": "configuration",
    "proj.p1.desc": "One configuration for a ThinkPad T490 and a Mac mini M4.",
    "proj.p1.body": "Common Home Manager, separate system modules, one flake. The configuration runs on both machines; I am tidying the modules and moving the remaining settings.",
    "proj.p1.link": "open repository",
    "photo.title": "photography",
    "photo.note": "events I have photographed",
    "photo.catEvents": "events",
    "photo.count": "6 events",
    "photo.media": "media service",
    "photo.portfolioLabel": "full portfolio",
    "photo.portfolioNote": "concerts · festivals · sessions",
    "gear.title": "gear",
    "gear.note": "work and photography",
    "gear.workLabel": "work",
    "gear.photoLabel": "photography",
    "gear.g1l": "camera",
    "gear.g2l": "lens",
    "gear.g3l": "manual",
    "gear.g4l": "editing",
    "gear.g5l": "desktop",
    "gear.g6l": "mobile",
    "gear.phoneLabel": "phone",
    "gear.audioLabel": "headphones",
    "contact.title": "contact",
    "contact.note": "email, GitHub, Instagram, portfolio",
    "contact.emailLabel": "email",
    "contact.portfolioLabel": "portfolio",
    "footer.top": "back to top",
    "menu.title": "menu",
    "menu.close": "close",
    "menu.label": "Mobile menu",
    "meta.title": "Kamil Buczak · portfolio",
    "meta.desc": "Kamil Buczak, 8th-grade student from Jarosław. Computer science, competitions, projects and photography. Facts, dates, links."
  };

  const PL = {
    "meta.title": "Kamil Buczak · portfolio",
    "meta.desc": "Kamil Buczak, uczeń 8 klasy z Jarosławia. Informatyka, konkursy, projekty i fotografia. Fakty, daty, linki."
  };

  /* Store the Polish defaults that are already in the document. */
  const originals = new Map();
  $$("[data-i18n]").forEach((el) => originals.set(el, el.textContent));
  const ariaOriginals = new Map();
  $$("[data-i18n-aria]").forEach((el) => ariaOriginals.set(el, el.getAttribute("aria-label") || ""));
  const phOriginals = new Map();
  $$("[data-i18n-placeholder]").forEach((el) => phOriginals.set(el, el.getAttribute("placeholder") || ""));
  const altOriginals = new Map();
  $$("[data-i18n-alt]").forEach((el) => altOriginals.set(el, el.getAttribute("alt") || ""));

  const queryLang = new URLSearchParams(window.location.search).get("lang");
  let lang = queryLang === "en" || (!queryLang && safeStore.get("kamil:lang") === "en") ? "en" : "pl";

  function setLang(next, persist = true) {
    lang = next === "en" ? "en" : "pl";
    const dict = lang === "en" ? EN : null;

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict && dict[key] != null) el.textContent = dict[key];
      else if (originals.has(el)) el.textContent = originals.get(el);
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      if (dict && dict[key] != null) el.setAttribute("aria-label", dict[key]);
      else if (ariaOriginals.has(el)) el.setAttribute("aria-label", ariaOriginals.get(el));
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const key = el.dataset.i18nPlaceholder;
      if (dict && dict[key] != null) el.setAttribute("placeholder", dict[key]);
      else if (phOriginals.has(el)) el.setAttribute("placeholder", phOriginals.get(el));
    });
    $$("[data-i18n-alt]").forEach((el) => {
      const key = el.dataset.i18nAlt;
      if (dict && dict[key] != null) el.setAttribute("alt", dict[key]);
      else if (altOriginals.has(el)) el.setAttribute("alt", altOriginals.get(el));
    });

    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    $$("[data-lang-btn]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === lang));
    });

    const meta = dict || PL;
    document.title = meta["meta.title"];
    const desc = $('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta["meta.desc"]);

    if (persist) safeStore.set("kamil:lang", lang);
  }

  /* Language buttons */
  $$("[data-lang-btn]").forEach((btn) => {
    btn.addEventListener("click", () => setLang(btn.dataset.langBtn));
  });

  /* UTC and Poland clocks */
  const clockUtc = $$("[data-clock-utc]");
  const clockPl = $$("[data-clock-pl]");
  function tick() {
    if (!clockUtc.length && !clockPl.length) return;
    const now = new Date();
    const fmt = (tz) => new Intl.DateTimeFormat("en-GB", {
      timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
    }).format(now);
    clockUtc.forEach((el) => { el.textContent = fmt("UTC"); });
    clockPl.forEach((el) => { el.textContent = fmt("Europe/Warsaw"); });
  }
  tick();
  setInterval(tick, 1000);

  /* Scroll progress, active navigation and the prompt path */
  const progress = $("[data-progress]");
  const pathEl = $("[data-path]");
  const navLinks = $$("[data-nav]");
  const sections = navLinks
    .map((a) => document.getElementById(a.dataset.nav))
    .filter(Boolean);
  let frame = 0;
  let currentPath = "~";

  function onFrame() {
    frame = 0;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    if (progress) {
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      progress.style.transform = "scaleX(" + p + ")";
    }
    const marker = window.scrollY + window.innerHeight * 0.3;
    let active = "";
    for (const section of sections) {
      if (section.offsetTop <= marker) active = section.id;
    }
    navLinks.forEach((a) => {
      if (active && a.dataset.nav === active) a.setAttribute("aria-current", "location");
      else a.removeAttribute("aria-current");
    });
    const nextPath = active ? "~/" + active : "~";
    if (pathEl && nextPath !== currentPath) {
      currentPath = nextPath;
      pathEl.textContent = nextPath;
    }
  }
  function scheduleFrame() {
    if (!frame) frame = requestAnimationFrame(onFrame);
  }
  window.addEventListener("scroll", scheduleFrame, { passive: true });
  window.addEventListener("resize", scheduleFrame);
  scheduleFrame();

  /* Reveals (the ?static flag settles them for capture and printing) */
  const isStatic = new URLSearchParams(window.location.search).has("static");
  if (isStatic) document.documentElement.classList.add("static");
  const reveals = $$(".reveal");
  if (isStatic || reduced() || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -7% 0px" });
    reveals.forEach((el) => io.observe(el));
  }

  /* Typewriter scroll cue (static/reduced states keep the full label) */
  const scrollCue = $("[data-scroll-cue]");
  const scrollText = scrollCue && $(".scroll-text", scrollCue);
  if (scrollCue && scrollText && !isStatic && !reduced()) {
    const label = scrollText.textContent.trim();
    scrollText.textContent = "";
    let i = 0;
    const type = () => {
      scrollText.textContent = label.slice(0, i);
      i += 1;
      if (i <= label.length) window.setTimeout(type, 85);
    };
    window.setTimeout(type, 1100);
  }

  /* Project accordions */
  $$(".proj-btn").forEach((btn) => {
    const article = btn.closest(".proj");
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    if (!article || !panel) return;
    const setPanelState = (open) => {
      panel.inert = !open;
      panel.setAttribute("aria-hidden", String(!open));
      $$("a, button", panel).forEach((el) => { el.tabIndex = open ? 0 : -1; });
    };
    setPanelState(false);
    btn.addEventListener("click", () => {
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isOpen));
      article.classList.toggle("is-open", !isOpen);
      setPanelState(!isOpen);
    });
  });

  /* Mobile menu */
  const menu = $("#menu");
  const menuOpen = $("[data-menu-open]");
  let menuFocus = null;
  if (menu && menuOpen) {
    let menuClosing = false;
    const openMenu = () => {
      menuFocus = menuOpen;
      if (!menu.open) menu.showModal();
      document.body.classList.add("menu-active");
      requestAnimationFrame(() => {
        menu.classList.add("is-open");
        menuOpen.classList.add("is-open");
      });
      const first = $(".menu-close", menu);
      if (first) first.focus();
    };
    const closeMenu = () => {
      if (!menu.open || menuClosing) return;
      menuClosing = true;
      menu.classList.remove("is-open");
      menu.classList.add("is-closing");
      menuOpen.classList.remove("is-open");
      const delay = reduced() ? 0 : 240;
      window.setTimeout(() => {
        menu.close();
        menu.classList.remove("is-closing");
        menuClosing = false;
      }, delay);
    };
    menuOpen.addEventListener("click", openMenu);
    $$("[data-menu-close], [data-menu-link]", menu).forEach((el) => {
      el.addEventListener("click", closeMenu);
    });
    menu.addEventListener("cancel", (event) => {
      event.preventDefault();
      closeMenu();
    });
    menu.addEventListener("close", () => {
      document.body.classList.remove("menu-active");
      menu.classList.remove("is-open", "is-closing");
      menuOpen.classList.remove("is-open");
      if (menuFocus && typeof menuFocus.focus === "function") menuFocus.focus();
    });
  }

  /* The whole footer returns to top; the link stays for keyboard users */
  const footer = $(".footer");
  if (footer) {
    footer.addEventListener("click", (event) => {
      if (event.target.closest("a")) return;
      window.scrollTo({ top: 0, behavior: reduced() ? "auto" : "smooth" });
    });
  }

  /* Initial language */
  setLang(lang, false);
})();

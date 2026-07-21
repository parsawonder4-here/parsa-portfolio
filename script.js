/* ==========================================================================
   PARSA MIRHOSSEINI — PORTFOLIO
   script.js — i18n, theme, loader, reveals, interactions
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------
     1. TRANSLATIONS
     ------------------------------------------------------------------ */
  const translations = {
    fa: {
      meta: {
        title: "پارسا میرحسینی | بازاریاب دیجیتال و تولیدکننده محتوا",
        desc: "نمونه‌کار پارسا میرحسینی — بازاریاب دیجیتال، تولیدکننده محتوا و عکاس پرتره."
      },
      loader: { label: "در حال باز شدن دیافراگم" },
      nav: {
        about: "درباره من", education: "تحصیلات", skills: "مهارت‌ها",
        projects: "پروژه‌ها", interests: "علایق", contact: "تماس", home: "صفحه اصلی"
      },
      hero: {
        eyebrow: "پرتره · محتوا · برند",
        titleLine1: "من صحنه را",
        titleLine2: "به کادر می‌کشم.",
        subtitle: "پارسا میرحسینی — دانشجوی MBA بازاریابی با پیشینه فناوری اطلاعات. علاقه‌مند به دیجیتال مارکتینگ، تولید محتوا و برندینگ؛ با نگاهی که از پشت لنز دوربین شکل گرفته.",
        ctaPrimary: "دیدن نمونه‌کارها",
        ctaSecondary: "شروع گفت‌وگو",
        location: "اصفهان، ایران",
        status: "آماده همکاری",
        scroll: "اسکرول",
        scrollDown: "رفتن به بخش درباره من"
      },
      about: {
        eyebrow: "درباره من",
        title: "دیدی تحلیلی، دستانی خلاق.",
        p1: "دانشجوی کارشناسی ارشد MBA با گرایش بازاریابی و فارغ‌التحصیل فناوری اطلاعات هستم. به دیجیتال مارکتینگ، تولید محتوای خلاق، برندینگ و رفتار مصرف‌کننده علاقه‌مندم و پیوسته در حال توسعه‌ی مهارت‌های تخصصی خودم در این حوزه‌ها هستم.",
        p2: "با ترکیب دانش فنی، نگاه تحلیلی و علاقه به تولید محتوای بصری، یادگیری سریع، حل مسئله و کار با ابزارهای هوش مصنوعی از نقاط قوت من هستند. هدفم آغاز فعالیت حرفه‌ای در یک تیم خلاق است؛ جایی که بتوانم در تولید محتوا، مدیریت شبکه‌های اجتماعی و توسعه‌ی برند نقشی مؤثر ایفا کنم.",
        stat1: "مدرک تحصیلی", stat2: "حوزه مهارتی", stat3: "در گردش‌کار روزانه"
      },
      education: {
        eyebrow: "مسیر تحصیلی",
        title: "پایه‌ای فنی، نگاهی بازاریابی.",
        item1: {
          tag: "فارغ‌التحصیل",
          title: "کارشناسی فناوری اطلاعات (IT)",
          major: "علوم کامپیوتر و فناوری اطلاعات",
          desc: "پایه‌ی فنی و تحلیلی که امروز در طراحی، توسعه‌ی وب و استفاده از ابزارهای هوش مصنوعی به کارم می‌آید."
        },
        item2: {
          tag: "در حال تحصیل",
          title: "کارشناسی ارشد مدیریت کسب‌وکار (MBA)",
          major: "گرایش بازاریابی",
          desc: "تمرکز بر استراتژی برند، رفتار مصرف‌کننده و بازاریابی محتوامحور در کنار پروژه‌های عملی دیجیتال."
        }
      },
      skills: {
        eyebrow: "مهارت‌ها",
        title: "نورسنجی مهارت‌ها.",
        lead: "مثل تنظیم نوردهی در عکاسی، هر مهارت را آگاهانه تمرین کرده‌ام — برخی در نور کامل، برخی هنوز در حال باز شدن دیافراگم.",
        cat1: {
          title: "دیجیتال مارکتینگ",
          i1: "اصول دیجیتال مارکتینگ", i2: "بازاریابی محتوایی", i3: "برندینگ و هویت برند",
          i4: "رفتار مصرف‌کننده", i5: "ایده‌پردازی شبکه‌های اجتماعی", i6: "هوش مصنوعی در بازاریابی"
        },
        cat2: { title: "ابزارها و فناوری", c: "مبانی C" },
        cat3: {
          title: "تولید محتوای بصری",
          i1: "عکاسی پرتره با DSLR", i2: "نورپردازی و ترکیب‌بندی",
          i3: "ویرایش تصویر با Lightroom", i4: "درک زیبایی‌شناسی بصری"
        },
        cat4: {
          title: "مهارت‌های فردی",
          c1: "یادگیری سریع", c2: "تفکر تحلیلی", c3: "خلاقیت و ایده‌پردازی",
          c4: "حل مسئله", c5: "مسئولیت‌پذیری", c6: "کار تیمی"
        }
      },
      projects: {
        eyebrow: "نمونه‌کارها",
        title: "پروژه‌های شخصی.",
        lead: "دو پروژه که نگاه من به محتوا و طراحی را نشان می‌دهند: یکی پشت دوربین، دیگری پشت کد.",
        p1: {
          title: "عکاسی پرتره",
          desc: "مجموعه‌ای از پروژه‌های شخصی عکاسی پرتره؛ از هدایت سوژه در انتخاب ژست و کادربندی تا ویرایش نهایی در Lightroom، با تمرکز بر خلق محتوای بصری باکیفیت.",
          t1: "نورپردازی", t2: "ترکیب‌بندی"
        },
        p2: {
          title: "وب‌سایت نمونه‌کار شخصی",
          desc: "طراحی و توسعه‌ی همین وب‌سایت برای معرفی حرفه‌ای؛ ساختاری مدرن، رابط کاربری ساده و استفاده از ابزارهای هوش مصنوعی در تمام مراحل طراحی و توسعه.",
          t1: "دو زبانه", t2: "طراحی UI/UX"
        }
      },
      interests: {
        eyebrow: "حوزه‌های مورد علاقه",
        title: "جایی که کنجکاوی من متمرکز است.",
        i1: "دیجیتال مارکتینگ", i2: "تولید محتوا", i3: "برندینگ",
        i4: "بازاریابی شبکه‌های اجتماعی", i5: "استراتژی محتوا", i6: "رفتار مصرف‌کننده",
        i7: "روان‌شناسی تبلیغات", i8: "بازاریابی ویروسی", i9: "هوش مصنوعی در بازاریابی"
      },
      contact: {
        eyebrow: "تماس",
        title: "بیایید یک ایده‌ی خوب را شروع کنیم.",
        lead: "برای همکاری، فرصت شغلی یا حتی یک گفت‌وگوی کوتاه درباره‌ی برندسازی و محتوا، خوشحال می‌شوم از من بشنوید.",
        emailLabel: "ایمیل", phoneLabel: "تلفن", locationLabel: "موقعیت",
        locationValue: "اصفهان، توحید", cta: "ارسال ایمیل"
      },
      footer: { text: "© 2026 پارسا میرحسینی — طراحی و توسعه با دقت." }
    },

    en: {
      meta: {
        title: "Parsa Mirhosseini | Digital Marketer & Content Creator",
        desc: "Portfolio of Parsa Mirhosseini — Digital Marketer, Content Creator and Portrait Photographer."
      },
      loader: { label: "Opening the aperture" },
      nav: {
        about: "About", education: "Education", skills: "Skills",
        projects: "Projects", interests: "Interests", contact: "Contact", home: "Home"
      },
      hero: {
        eyebrow: "Portraits · Content · Brand",
        titleLine1: "I frame",
        titleLine2: "the story.",
        subtitle: "Parsa Mirhosseini — MBA Marketing student with an IT background. Focused on digital marketing, content creation and branding, shaped by a habit of looking through a camera lens.",
        ctaPrimary: "View projects",
        ctaSecondary: "Start a conversation",
        location: "Isfahan, Iran",
        status: "Open to opportunities",
        scroll: "Scroll",
        scrollDown: "Go to About section"
      },
      about: {
        eyebrow: "About me",
        title: "An analytical eye, a creative hand.",
        p1: "I'm an MBA Marketing student with a Bachelor's degree in Information Technology. I'm drawn to digital marketing, creative content production, branding and consumer behavior, and I'm continuously building specialized skills across these areas.",
        p2: "By combining technical grounding, analytical thinking and a passion for visual content, I bring fast learning, problem-solving and comfort with AI tools to everything I do. My goal is to start my professional career on a creative team, contributing meaningfully to content creation, social media management and brand development.",
        stat1: "Degrees", stat2: "Skill areas", stat3: "Baked into my workflow"
      },
      education: {
        eyebrow: "Academic path",
        title: "A technical base, a marketing lens.",
        item1: {
          tag: "Graduated",
          title: "Bachelor's Degree in Information Technology",
          major: "Computer Science & IT",
          desc: "The technical, analytical foundation I now draw on for design, web development and working with AI tools."
        },
        item2: {
          tag: "In progress",
          title: "Master of Business Administration (MBA)",
          major: "Major: Marketing",
          desc: "Focused on brand strategy, consumer behavior and content-driven marketing alongside hands-on digital projects."
        }
      },
      skills: {
        eyebrow: "Skills",
        title: "A light reading on my skill set.",
        lead: "Like metering light before a shot, I approach every skill deliberately — some are fully exposed, others are still opening up.",
        cat1: {
          title: "Digital Marketing",
          i1: "Digital marketing fundamentals", i2: "Content marketing", i3: "Branding & brand identity",
          i4: "Consumer behavior analysis", i5: "Social media content ideation", i6: "AI in marketing"
        },
        cat2: { title: "Tools & technology", c: "Basic C programming" },
        cat3: {
          title: "Visual content",
          i1: "DSLR portrait photography", i2: "Lighting & composition",
          i3: "Photo editing with Lightroom", i4: "Visual aesthetics"
        },
        cat4: {
          title: "Soft skills",
          c1: "Fast learner", c2: "Analytical thinking", c3: "Creativity & ideation",
          c4: "Problem solving", c5: "Responsibility", c6: "Teamwork"
        }
      },
      projects: {
        eyebrow: "Selected work",
        title: "Personal projects.",
        lead: "Two projects that reflect how I think about content and design — one behind the camera, one behind the code.",
        p1: {
          title: "Portrait Photography",
          desc: "A series of personal portrait photography projects — directing subjects through posing and framing, then finishing each image in Lightroom, with a focus on high-quality visual content.",
          t1: "Lighting", t2: "Composition"
        },
        p2: {
          title: "Personal Portfolio Website",
          desc: "Designed and built this very website to present my work professionally — a modern structure, a clean interface, and AI-assisted tools used throughout design and development.",
          t1: "Bilingual", t2: "UI/UX design"
        }
      },
      interests: {
        eyebrow: "Areas of interest",
        title: "Where my curiosity lives.",
        i1: "Digital Marketing", i2: "Content Creation", i3: "Branding",
        i4: "Social Media Marketing", i5: "Content Strategy", i6: "Consumer Behavior",
        i7: "Advertising Psychology", i8: "Viral Marketing", i9: "AI in Marketing"
      },
      contact: {
        eyebrow: "Contact",
        title: "Let's start a good idea.",
        lead: "For collaborations, job opportunities, or just a short chat about branding and content — I'd love to hear from you.",
        emailLabel: "Email", phoneLabel: "Phone", locationLabel: "Location",
        locationValue: "Isfahan, Tohid", cta: "Send an email"
      },
      footer: { text: "© 2026 Parsa Mirhosseini — Designed & built with care." }
    }
  };

  /* ------------------------------------------------------------------
     2. HELPERS
     ------------------------------------------------------------------ */
  function getByPath(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  const STORAGE_LANG = "pm-portfolio-lang";
  const STORAGE_THEME = "pm-portfolio-theme";

  /* ------------------------------------------------------------------
     3. I18N ENGINE
     ------------------------------------------------------------------ */
  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = getByPath(dict, key);
      if (value !== null) el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.getAttribute("data-i18n-aria");
      const value = getByPath(dict, key);
      if (value !== null) el.setAttribute("aria-label", value);
    });

    // meta description + title
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict.meta) metaDesc.setAttribute("content", dict.meta.desc);
    if (dict.meta) document.title = dict.meta.title;

    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "fa" ? "rtl" : "ltr");

    document.querySelectorAll(".lang-toggle__option").forEach((opt) => {
      opt.classList.toggle("is-active", opt.getAttribute("data-lang") === lang);
    });

    localStorage.setItem(STORAGE_LANG, lang);
  }

  function initLanguage() {
    const saved = localStorage.getItem(STORAGE_LANG);
    const lang = saved === "en" || saved === "fa" ? saved : "fa"; // Persian default
    applyLanguage(lang);

    const toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("lang");
        applyLanguage(current === "fa" ? "en" : "fa");
      });
    }
  }

  /* ------------------------------------------------------------------
     4. THEME (dark default, light optional)
     ------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    }

    const btn = document.getElementById("themeToggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const isLight = document.documentElement.getAttribute("data-theme") === "light";
        if (isLight) {
          document.documentElement.removeAttribute("data-theme");
          localStorage.setItem(STORAGE_THEME, "dark");
        } else {
          document.documentElement.setAttribute("data-theme", "light");
          localStorage.setItem(STORAGE_THEME, "light");
        }
      });
    }
  }

  /* ------------------------------------------------------------------
     5. LOADER (aperture iris opening)
     ------------------------------------------------------------------ */
  function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;

    const finish = () => {
      loader.classList.add("is-opening");
      window.setTimeout(() => {
        loader.classList.add("is-hidden");
      }, 550);
      window.setTimeout(() => {
        loader.remove();
      }, 1400);
    };

    if (document.readyState === "complete") {
      window.setTimeout(finish, 300);
    } else {
      window.addEventListener("load", () => window.setTimeout(finish, 300));
      // fail-safe in case load never fires quickly
      window.setTimeout(finish, 2200);
    }
  }

  /* ------------------------------------------------------------------
     6. NAV — mobile menu + scrolled state
     ------------------------------------------------------------------ */
  function initNav() {
    const nav = document.getElementById("nav");
    const burger = document.getElementById("navBurger");
    const menu = document.getElementById("mobileMenu");

    if (burger && menu) {
      burger.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", String(isOpen));
      });
      menu.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          menu.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
        })
      );
    }

    if (nav) {
      let lastScrolled = false;
      window.addEventListener(
        "scroll",
        () => {
          const scrolled = window.scrollY > 10;
          if (scrolled !== lastScrolled) {
            nav.style.setProperty(
              "--nav-shadow",
              scrolled ? "0 10px 30px -14px rgba(0,0,0,0.5)" : "none"
            );
            lastScrolled = scrolled;
          }
        },
        { passive: true }
      );
    }
  }

  /* ------------------------------------------------------------------
     7. SCROLL REVEALS + SKILL METERS
     ------------------------------------------------------------------ */
  function initReveals() {
    const revealEls = document.querySelectorAll(".reveal");
    const meterEls = document.querySelectorAll(".meter");

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      meterEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const meterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            meterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    meterEls.forEach((el) => meterObserver.observe(el));
  }

  /* ------------------------------------------------------------------
     8. SMOOTH ANCHOR SCROLL (offset for fixed nav)
     ------------------------------------------------------------------ */
  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const id = link.getAttribute("href");
        if (!id || id === "#") return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        const offset = 90;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
      });
    });
  }

  /* ------------------------------------------------------------------
     INIT
     ------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initLanguage();
    initTheme();
    initNav();
    initReveals();
    initSmoothAnchors();
  });

  initLoader();
})();

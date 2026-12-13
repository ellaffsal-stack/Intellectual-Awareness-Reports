const translations = {
    ar: {
        siteTitle: "تقارير الوعي الفكري",
        scrollBtn: "التقارير",
        tabAll: "الكل",
        tabNational: "الوطن والمواطنة",
        tabPeace: "التسامح والسلام",
        tabDigital: "الأمان الرقمي",
        rep1: "تقرير تفعيل برنامج يوم التسامح العالمي",
        rep2: "تقرير تفعيل ندوة مهددات المواطنة",
        rep3: "تقرير تنفيذ ورشة عمل يوم السلام العالمي",
        rep4: "تقرير حضور ندوة بوصلة الأمان في عالم الألعاب الإلكترونية",
        rep5: "تقرير تفعيل اليوم الوطني السعودي 96",
        rep6: "تقرير حضور ندوة السلام والتنمية رسالة المملكة العربية السعودية",
        footerTitle: "تقارير الوعي الفكري",
        roleCoordinator: "منسقة الوعي الفكري",
        nameCoordinator: "أستاذه/حنان الحارثي",
        rolePrincipal: "مديرة المدرسه",
        namePrincipal: "استاذه /سحر الشهري",
        roleVice: "وكيلة المدرسه",
        nameVice: "استاذه/نوال الجعيد"
    },
    en: {
        siteTitle: "Intellectual Awareness Reports",
        scrollBtn: "Reports",
        tabAll: "All",
        tabNational: "Nation & Citizenship",
        tabPeace: "Tolerance & Peace",
        tabDigital: "Digital Safety",
        rep1: "International Day for Tolerance Program Report",
        rep2: "Threats to Citizenship Symposium Report",
        rep3: "International Day of Peace Workshop Report",
        rep4: "Safety Compass in Electronic Gaming Symposium Report",
        rep5: "96th Saudi National Day Activation Report",
        rep6: "Peace & Development: Message of Saudi Arabia Symposium Report",
        footerTitle: "Intellectual Awareness Reports",
        roleCoordinator: "Intellectual Awareness Coordinator",
        nameCoordinator: "Ms. Hanan Al-Harthi",
        rolePrincipal: "School Principal",
        namePrincipal: "Ms. Sahar Al-Shehri",
        roleVice: "School Vice Principal",
        nameVice: "Ms. Nawal Al-Juaid"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const htmlEl = document.documentElement;
    const langToggle = document.getElementById("lang-toggle");
    const langText = document.getElementById("lang-text");
    const themeToggle = document.getElementById("theme-toggle");
    const themeIcon = document.getElementById("theme-icon");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const navLinks = document.querySelectorAll("[data-filter-link]");
    const cards = document.querySelectorAll(".report-card");
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxTitle = document.getElementById("lightbox-title");
    const lightboxClose = document.getElementById("lightbox-close");

    let lang = localStorage.getItem("lang") || "ar";
    let theme = localStorage.getItem("theme") || "light";

    function setLanguage(nextLang) {
        lang = nextLang;
        htmlEl.setAttribute("lang", lang);
        htmlEl.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
        langText.textContent = lang === "ar" ? "English" : "العربية";

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        localStorage.setItem("lang", lang);
    }

    function setTheme(nextTheme) {
        theme = nextTheme;
        htmlEl.setAttribute("data-theme", theme);
        themeIcon.textContent = theme === "light" ? "🌙" : "☀️";
        localStorage.setItem("theme", theme);
    }

    function filterCards(category) {
        filterButtons.forEach((btn) => {
            btn.classList.toggle("active", btn.getAttribute("data-filter") === category);
        });

        cards.forEach((card) => {
            const cardCategory = card.getAttribute("data-category");
            card.classList.toggle("hidden", category !== "all" && category !== cardCategory);
        });
    }

    setLanguage(lang);
    setTheme(theme);

    langToggle.addEventListener("click", () => {
        setLanguage(lang === "ar" ? "en" : "ar");
    });

    themeToggle.addEventListener("click", () => {
        setTheme(theme === "light" ? "dark" : "light");
    });

    filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            filterCards(btn.getAttribute("data-filter"));
        });
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            filterCards(link.getAttribute("data-filter-link"));
        });
    });

    cards.forEach((card) => {
        card.addEventListener("click", () => {
            const img = card.querySelector("img");
            const title = card.querySelector("h2").textContent;
            lightboxImg.src = img.src;
            lightboxImg.alt = title;
            lightboxTitle.textContent = title;
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
        });
    });

    function closeModal() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImg.src = "";
    }

    lightboxClose.addEventListener("click", closeModal);

    lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) {
            closeModal();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox.classList.contains("open")) {
            closeModal();
        }
    });
});
/* ============================================================
   HUSSNAIN RAZA — PORTFOLIO
   Navigation · GSAP motion · counters · contact form
   ============================================================ */

(function () {
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  const hasScrollTrigger = typeof window.ScrollTrigger !== "undefined";

  const select = (selector, context = document) => context.querySelector(selector);
  const selectAll = (selector, context = document) =>
    Array.from(context.querySelectorAll(selector));

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    setYear();
    initHeader();
    initScrollProgress();
    initScrollSpy();
    initMobileMenu();
    initSmoothAnchors();
    initContactForm();
    initBackToTop();
    initAnimations();
  }

  /* ----------------------------------------------------------
     Utilities
  ---------------------------------------------------------- */
  function setYear() {
    const year = select("#year");
    if (year) year.textContent = new Date().getFullYear();
  }

  function scrollToTarget(target) {
    if (!target) return;

    if (target.id === "home") {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      return;
    }

    const header = select("#siteHeader");
    const offset = (header ? header.offsetHeight : 80) + 18;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top: Math.max(0, top), behavior: reduceMotion ? "auto" : "smooth" });
  }

  /* ----------------------------------------------------------
     Header state + progress bar
  ---------------------------------------------------------- */
  function initHeader() {
    const header = select("#siteHeader");
    if (!header) return;

    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initScrollProgress() {
    const bar = select("#scrollProgress");
    if (!bar) return;

    let ticking = false;

    const update = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  /* ----------------------------------------------------------
     Scroll spy
  ---------------------------------------------------------- */
  function initScrollSpy() {
    const sections = selectAll("main section[id]");
    const desktopLinks = selectAll(".nav-link");
    const mobileLinks = selectAll(".mobile-nav a");
    if (!sections.length) return;

    let ticking = false;

    const update = () => {
      const header = select("#siteHeader");
      const marker = (header ? header.offsetHeight : 80) + 80;
      let current = sections[0].id;

      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= marker) {
          current = section.id;
        }
      });

      if (window.scrollY < 120) current = "home";

      [...desktopLinks, ...mobileLinks].forEach((link) => {
        const href = link.getAttribute("href");
        link.classList.toggle("is-active", href === `#${current}`);
      });

      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  /* ----------------------------------------------------------
     Mobile menu
  ---------------------------------------------------------- */
  function initMobileMenu() {
    const button = select("#hamburger");
    const menu = select("#mobileMenu");
    if (!button || !menu) return;

    let isOpen = false;

    const openMenu = () => {
      isOpen = true;
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      button.classList.add("is-active");
      button.setAttribute("aria-expanded", "true");
      button.setAttribute("aria-label", "Close navigation menu");
      document.body.classList.add("menu-open");

      if (hasGSAP && !reduceMotion) {
        window.gsap.fromTo(
          menu.querySelectorAll(".mobile-nav a"),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.055,
            delay: 0.12,
            ease: "power3.out",
            overwrite: true,
          }
        );
        window.gsap.fromTo(
          menu.querySelector(".mobile-menu-footer"),
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, delay: 0.36, ease: "power3.out", overwrite: true }
        );
      }
    };

    const closeMenu = () => {
      if (!isOpen) return;
      isOpen = false;
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      button.classList.remove("is-active");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open navigation menu");
      document.body.classList.remove("menu-open");
    };

    button.addEventListener("click", () => {
      isOpen ? closeMenu() : openMenu();
    });

    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024) closeMenu();
    });

    window.closeMobileMenu = closeMenu;
  }

  /* ----------------------------------------------------------
     Smooth anchor navigation
  ---------------------------------------------------------- */
  function initSmoothAnchors() {
    selectAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (!href || href.length < 2) return;

        const target = document.getElementById(href.slice(1));
        if (!target) return;

        event.preventDefault();

        if (typeof window.closeMobileMenu === "function") {
          window.closeMobileMenu();
        }

        scrollToTarget(target);

        if (window.history && window.history.pushState) {
          window.history.pushState(null, "", href);
        }
      });
    });
  }

  /* ----------------------------------------------------------
     GSAP motion
  ---------------------------------------------------------- */
  function initAnimations() {
    if (!hasGSAP) return;

    if (hasScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);

    if (reduceMotion) {
      selectAll(".skill-fill").forEach((bar) => {
        bar.style.width = bar.style.width || "0%";
      });
      return;
    }

    const gsap = window.gsap;

    /* Hero entrance */
    const heroTimeline = gsap.timeline({
      delay: 0.12,
      defaults: { ease: "power3.out" },
    });

    heroTimeline
      .from("#siteHeader", { y: -18, opacity: 0, duration: 0.55 })
      .from(".hero-eyebrow", { y: 16, opacity: 0, duration: 0.55 }, "-=0.28")
      .from(
        ".hero-title .line-inner",
        { yPercent: 115, duration: 1.05, stagger: 0.085, ease: "power4.out" },
        "-=0.38"
      )
      .from(".hero-role", { y: 14, opacity: 0, duration: 0.5 }, "-=0.58")
      .from(".hero-desc", { y: 16, opacity: 0, duration: 0.55 }, "-=0.38")
      .from(".hero-actions", { y: 16, opacity: 0, duration: 0.55 }, "-=0.38")
      .from(".hero-tech", { y: 14, opacity: 0, duration: 0.5 }, "-=0.36")
      .from(
        ".portrait-shell",
        { y: 34, opacity: 0, scale: 0.97, duration: 1.05, ease: "power3.out" },
        "-=1.08"
      )
      .from(
        ".floating-card",
        { y: 14, opacity: 0, scale: 0.96, duration: 0.5, stagger: 0.1 },
        "-=0.62"
      )
      .from(".hero-foot", { opacity: 0, y: 10, duration: 0.5 }, "-=0.28");

    /* Hero parallax */
    if (hasScrollTrigger && window.innerWidth > 1024) {
      gsap.to(".portrait-shell", {
        yPercent: -7,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(".hero-glow", {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.4,
        },
      });
    }

    if (!hasScrollTrigger) return;

    /* Generic reveal */
    selectAll("[data-reveal]").forEach((element) => {
      const delay = parseFloat(element.dataset.revealDelay || "0");

      if (element.classList.contains("section-head")) {
        gsap.from(Array.from(element.children), {
          y: 28,
          opacity: 0,
          duration: 0.8,
          delay,
          stagger: 0.09,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            once: true,
          },
        });
        return;
      }

      gsap.from(element, {
        y: 34,
        opacity: 0,
        duration: 0.85,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true,
        },
      });
    });

    /* Grouped reveals */
    selectAll("[data-reveal-group]").forEach((group) => {
      const items = group.querySelectorAll("[data-reveal-item]");
      if (!items.length) return;

      gsap.from(items, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: group,
          start: "top 86%",
          once: true,
        },
      });
    });

    /* Skill bars */
    selectAll(".skill-fill").forEach((bar) => {
      gsap.from(bar, {
        width: 0,
        duration: 1.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: bar,
          start: "top 93%",
          once: true,
        },
      });
    });

    /* Counters */
    selectAll("[data-counter]").forEach((counter) => {
      const target = parseInt(counter.dataset.counter, 10);
      if (Number.isNaN(target)) return;

      const state = { value: 0 };

      gsap.to(state, {
        value: target,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: counter,
          start: "top 92%",
          once: true,
        },
        onUpdate: () => {
          counter.textContent = Math.round(state.value);
        },
      });
    });

    /* Keep triggers accurate once images / fonts have settled */
    window.addEventListener("load", () => {
      window.ScrollTrigger.refresh();
    });
  }

  /* ----------------------------------------------------------
     Contact form
  ---------------------------------------------------------- */
  function initContactForm() {
    const form = select("#contactForm");
    if (!form) return;

    const submitButton = select("#submitBtn");
    const status = select("#formStatus");
    const label = submitButton ? submitButton.querySelector(".btn-label") : null;
    const originalLabel = label ? label.textContent : "Send Message";

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.classList.add("is-loading");
      }
      if (label) label.textContent = "Sending…";
      if (status) {
        status.textContent = "";
        status.classList.remove("is-error");
      }

      try {
        const response = await fetch(form.action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });

        if (!response.ok) throw new Error("Submission failed");

        form.reset();
        if (label) label.textContent = "Message Sent";
        if (status) {
          status.textContent =
            "Thanks for reaching out. Your message has been sent — I'll reply within 24 hours.";
        }

        window.setTimeout(() => {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.classList.remove("is-loading");
          }
          if (label) label.textContent = originalLabel;
        }, 5000);
      } catch (error) {
        if (label) label.textContent = "Try Again";
        if (status) {
          status.classList.add("is-error");
          status.innerHTML =
            'Something went wrong. Please email me directly at <a href="mailto:hussnainrazajaat163@gmail.com">hussnainrazajaat163@gmail.com</a>.';
        }

        window.setTimeout(() => {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.classList.remove("is-loading");
          }
          if (label) label.textContent = originalLabel;
        }, 4500);
      }
    });
  }

  /* ----------------------------------------------------------
     Back to top
  ---------------------------------------------------------- */
  function initBackToTop() {
    const button = select("#backToTop");
    if (!button) return;

    const update = () => {
      button.classList.toggle("show", window.scrollY > 600);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });

    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
})();

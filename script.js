/* ==========================================================================
   ozmikinfra.com — Single-Page Interactions
   ========================================================================== */

(function () {
  "use strict";

  const PROJECTS = {
    verandah: {
      title: "The Verandah Residence",
      category: "Residential · Turnkey Build",
      location: "Bengaluru, India",
      area: "6,400 sq. ft.",
      year: "2026",
      scope: "Architecture, Millwork, MEP & Styling",
      image: "assets/project-residential.jpg",
      alt: "The Verandah Residence dining and kitchen interior",
      summary:
        "A light-filled family sanctuary organized around a sculptural honed marble island and smoked European oak joinery. Concealed fresh-air cooling and acoustic limewash ceilings keep the open plan serene through busy evenings.",
      materials: ["Smoked Oak", "Honed Marble", "Mineral Limewash", "Aged Brass", "Venetian Terrazzo"]
    },
    sora: {
      title: "Sora Executive Atelier",
      category: "Commercial · Workplace Infrastructure",
      location: "Mumbai, India",
      area: "11,200 sq. ft.",
      year: "2025",
      scope: "Spatial Strategy, Acoustics, AV & Build",
      image: "assets/project-commercial.jpg",
      alt: "Sora Executive Atelier boardroom and fluted walnut wall",
      summary:
        "Designed for a private investment house, Sora replaces conventional glass offices with fluted walnut acoustic bays, ribbed-steel partitions, and a monolithic travertine boardroom table integrated with concealed conference power and circadian lighting.",
      materials: ["Fluted Walnut", "Roman Travertine", "Blackened Steel", "Ribbed Glass", "Saddle Leather"]
    },
    terracotta: {
      title: "Terracotta Courtyard Lounge",
      category: "Hospitality · Boutique Destination",
      location: "Hyderabad, India",
      area: "4,800 sq. ft.",
      year: "2025",
      scope: "Concept, Lighting Scenes & Turnkey Fit-Out",
      image: "assets/project-hospitality.jpg",
      alt: "Terracotta Courtyard Lounge plaster arches and sunken seating",
      summary:
        "Carved earthen plaster arches frame a sunken conversation pit looking onto a planted internal courtyard. Warm alabaster sconces transition smoothly from sunlit daytime café to intimate evening cocktail lounge.",
      materials: ["Terracotta Plaster", "Honed Basalt", "Raw Bouclé Linen", "Carved Alabaster"]
    },
    monolith: {
      title: "Monolith Penthouse",
      category: "Residential · Sky Residence",
      location: "Dubai, UAE",
      area: "5,100 sq. ft.",
      year: "2026",
      scope: "Interior Architecture, Automation & FF&E",
      image: "assets/project-penthouse.jpg",
      alt: "Monolith Penthouse primary suite with basalt stone wall",
      summary:
        "Perched forty floors above the skyline, the Monolith suite balances dramatic dark basalt stonework against sheer dune-toned drapery, floating timber plinths, and whisper-quiet KNX lighting automation.",
      materials: ["Honed Basalt", "Smoked Oak", "Sand Linen", "Burnished Bronze"]
    }
  };

  const MATERIALS = {
    travertine: {
      code: "OZ-ST-01 · Natural Stone",
      title: "Roman Travertine",
      swatchClass: "swatch-travertine",
      origin: "Tivoli, Italy",
      finish: "Filled & Honed Matte",
      app: "Feature Walls, Plinths, Foyers",
      desc: "Vein-cut porous limestone finished in a matte honed seal. Captures grazing daylight with subtle mineral warmth and develops quiet depth in high-traffic living volumes."
    },
    oak: {
      code: "OZ-WD-04 · Engineered Timber",
      title: "Smoked European Oak",
      swatchClass: "swatch-oak",
      origin: "Bavaria, Germany",
      finish: "Wire-Brushed Hardwax Oil",
      app: "Flooring, Kitchen Joinery, Ceilings",
      desc: "Kiln-smoked wide planks with tight architectural grain. Exceptionally stable in humid climates and engineered to be refinished gracefully over decades."
    },
    brass: {
      code: "OZ-MT-02 · Architectural Metal",
      title: "Unlacquered Brass",
      swatchClass: "swatch-brass",
      origin: "Moradabad & Milan",
      finish: "Hand-Brushed Satin",
      app: "Hardware, Shadow Trims, Lighting",
      desc: "Solid architectural brass alloy left intentionally living. Matures naturally through touch into a rich burnished bronze patina that echoes warm daylight."
    },
    limewash: {
      code: "OZ-PL-07 · Mineral Plaster",
      title: "Mineral Limewash",
      swatchClass: "swatch-limewash",
      origin: "Hand-Mixed In Studio",
      finish: "Three-Coat Chalk Matte",
      app: "Living Volumes, Arches, Suites",
      desc: "Breathable slaked-lime wall coating applied in sweeping cross-strokes. Softly diffuses direct light, regulates interior humidity, and eliminates flat synthetic glare."
    },
    walnut: {
      code: "OZ-WD-09 · Acoustic Millwork",
      title: "Fluted American Walnut",
      swatchClass: "swatch-walnut",
      origin: "FSC Certified, North America",
      finish: "CNC-Fluted Dead-Flat Lacquer",
      app: "Boardrooms, Wardrobes, Wall Bays",
      desc: "Precision-milled vertical timber flutes paired with dark acoustic felt backing. Introduces sculptural rhythm while dramatically absorbing speech reverberation."
    },
    basalt: {
      code: "OZ-ST-11 · Volcanic Stone",
      title: "Honed Deccan Basalt",
      swatchClass: "swatch-basalt",
      origin: "Maharashtra, India",
      finish: "Leather-Honed Low Sheen",
      app: "Hearths, Courtyards, Bath Suites",
      desc: "Dense, fine-grained volcanic stone quarried locally for low embodied carbon. Anchors minimalist rooms with tactile charcoal gravity and slip-resistant poise."
    }
  };

  /* ------------------------------------------------------------------------
     Sticky Header
     ------------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 48);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  const closeMenu = () => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  };

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const opening = !mobileDrawer.classList.contains("is-open");
      menuToggle.classList.toggle("is-open", opening);
      menuToggle.setAttribute("aria-expanded", String(opening));
      mobileDrawer.classList.toggle("is-open", opening);
      mobileDrawer.setAttribute("aria-hidden", String(!opening));
      document.body.classList.toggle("menu-open", opening);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     Portfolio Filter Tabs
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const workCards = document.querySelectorAll(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });

      workCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  /* ------------------------------------------------------------------------
     Project Case Study Modal
     ------------------------------------------------------------------------ */
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalLocation = document.getElementById("modal-location");
  const modalArea = document.getElementById("modal-area");
  const modalYear = document.getElementById("modal-year");
  const modalScope = document.getElementById("modal-scope");
  const modalChips = document.getElementById("modal-chips");
  const modalInquireBtn = document.getElementById("modal-inquire-btn");

  let lastTrigger = null;

  const openModal = (projectId, trigger) => {
    const project = PROJECTS[projectId];
    if (!project || !modal) return;
    lastTrigger = trigger;

    modalImg.src = project.image;
    modalImg.alt = project.alt;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;
    modalLocation.textContent = project.location;
    modalArea.textContent = project.area;
    modalYear.textContent = project.year;
    modalScope.textContent = project.scope;

    modalChips.innerHTML = "";
    project.materials.forEach((mat) => {
      const chip = document.createElement("span");
      chip.textContent = mat;
      modalChips.appendChild(chip);
    });

    modal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastTrigger) lastTrigger.focus();
  };

  workCards.forEach((card) => {
    const btn = card.querySelector(".work-card-btn");
    if (!btn) return;
    btn.addEventListener("click", () => openModal(card.dataset.project, btn));
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modalInquireBtn) modalInquireBtn.addEventListener("click", closeModal);

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  /* ------------------------------------------------------------------------
     Contact Phone Modal
     ------------------------------------------------------------------------ */
  const contactModal = document.getElementById("contact-modal");
  const contactModalClose = document.getElementById("contact-modal-close");
  const contactTriggers = document.querySelectorAll("[data-open-contact]");
  let lastContactTrigger = null;

  const openContactModal = (trigger) => {
    if (!contactModal) return;
    lastContactTrigger = trigger;
    closeMenu();
    contactModal.hidden = false;
    document.body.classList.add("modal-open");
    if (contactModalClose) contactModalClose.focus();
  };

  const closeContactModal = () => {
    if (!contactModal || contactModal.hidden) return;
    contactModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastContactTrigger) lastContactTrigger.focus();
  };

  contactTriggers.forEach((btn) => {
    btn.addEventListener("click", () => openContactModal(btn));
  });

  if (contactModalClose) contactModalClose.addEventListener("click", closeContactModal);

  if (contactModal) {
    contactModal.addEventListener("click", (e) => {
      if (e.target === contactModal) closeContactModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeContactModal();
      closeMenu();
    }
  });

  /* ------------------------------------------------------------------------
     Capabilities Accordion
     ------------------------------------------------------------------------ */
  const accordionItems = document.querySelectorAll(".accordion-item");
  accordionItems.forEach((item) => {
    const trigger = item.querySelector(".accordion-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");
      accordionItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherTrigger = other.querySelector(".accordion-trigger");
        if (otherTrigger) otherTrigger.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ------------------------------------------------------------------------
     Material Swatch Selector
     ------------------------------------------------------------------------ */
  const swatchBtns = document.querySelectorAll(".swatch-btn");
  const matPreview = document.getElementById("mat-preview");
  const matCode = document.getElementById("mat-code");
  const matTitle = document.getElementById("mat-title");
  const matDesc = document.getElementById("mat-desc");
  const matOrigin = document.getElementById("mat-origin");
  const matFinish = document.getElementById("mat-finish");
  const matApp = document.getElementById("mat-app");

  swatchBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = MATERIALS[btn.dataset.material];
      if (!data) return;

      swatchBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      matPreview.className = "material-preview " + data.swatchClass;
      matCode.textContent = data.code;
      matTitle.textContent = data.title;
      matDesc.textContent = data.desc;
      matOrigin.textContent = data.origin;
      matFinish.textContent = data.finish;
      matApp.textContent = data.app;
    });
  });

  /* ------------------------------------------------------------------------
     Consultation Inquiry Form
     ------------------------------------------------------------------------ */
  const form = document.getElementById("inquiry-form");
  const successBox = document.getElementById("form-success");
  const resetBtn = document.getElementById("reset-form-btn");

  const setError = (id, msg) => {
    const el = document.getElementById(id);
    if (el) el.textContent = msg;
  };

  if (form && successBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = form.name.value.trim();
      const emailVal = form.email.value.trim();
      const briefVal = form.brief.value.trim();
      const typologyVal = form.typology.value;

      let valid = true;
      setError("err-name", "");
      setError("err-email", "");
      setError("err-brief", "");

      if (nameVal.length < 2) {
        setError("err-name", "Please enter your name.");
        valid = false;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        setError("err-email", "Please enter a valid email address.");
        valid = false;
      }

      if (briefVal.length < 10) {
        setError("err-brief", "Please share a brief note about your project (10+ characters).");
        valid = false;
      }

      if (!valid) return;

      document.getElementById("success-name").textContent = nameVal;
      document.getElementById("success-typology").textContent = typologyVal.toLowerCase();
      document.getElementById("success-email").textContent = emailVal;

      form.hidden = true;
      successBox.hidden = false;
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        form.reset();
        successBox.hidden = true;
        form.hidden = false;
      });
    }
  }
})();

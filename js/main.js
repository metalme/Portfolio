(() => {
  const THEME_KEY = "portfolio-theme";
  const themeToggles = document.querySelectorAll(".theme-toggle, .mobile-theme-btn");
  const mobileThemeIcon = document.querySelector(".mobile-theme-btn span");

  function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light-mode", isLight);
    themeToggles.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isLight));
    });
    if (mobileThemeIcon) {
      mobileThemeIcon.textContent = isLight ? "☾" : "☼";
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  } else {
    applyTheme("dark");
  }

  themeToggles.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const nextTheme = document.body.classList.contains("light-mode") ? "dark" : "light";
      applyTheme(nextTheme);
      localStorage.setItem(THEME_KEY, nextTheme);
    });
  });

  // Barra de progreso de scroll + navegación activa
  const progressBar = document.getElementById("scrollProgressBar");
  const sideLinks = Array.from(document.querySelectorAll(".side-link"));
  const localSections = sideLinks
    .map((link) => {
      const href = link.getAttribute("href") || "";
      if (!href.startsWith("#")) return null;
      return document.querySelector(href);
    })
    .filter(Boolean);

  function updateOnScroll() {
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct}%`;
    }

    if (localSections.length > 0) {
      let currentSection = localSections[0];
      const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        currentSection = localSections[localSections.length - 1];
      } else {
        localSections.forEach((section) => {
          const box = section.getBoundingClientRect();
          if (box.top <= 170) {
            currentSection = section;
          }
        });
      }

      sideLinks.forEach((link) => {
        const href = link.getAttribute("href") || "";
        if (!href.startsWith("#")) return;
        const active = href === `#${currentSection.id}`;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }
  }

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  window.addEventListener("resize", updateOnScroll, { passive: true });
  updateOnScroll();

  // Scroll reveal genérico para secciones
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length > 0 && "IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  // Toast de notificaciones
  const toast = document.getElementById("toast");
  let toastTimeout = null;
  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  // Copiar correo al portapapeles
  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email");
      if (!email) return;
      try {
        await navigator.clipboard.writeText(email);
        showToast("✓ Correo copiado: " + email);
      } catch {
        const input = document.createElement("input");
        input.value = email;
        document.body.appendChild(input);
        input.select();
        document.execCommand("copy");
        document.body.removeChild(input);
        showToast("✓ Correo copiado: " + email);
      }
    });
  });

  // Filtros de certificaciones
  const filterButtons = document.querySelectorAll(".filter-btn");
  const certCards = document.querySelectorAll(".cert-card");
  if (filterButtons.length > 0 && certCards.length > 0) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.getAttribute("data-filter") || "all";
        filterButtons.forEach((btn) => btn.classList.toggle("is-active", btn === button));
        certCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          const shouldShow = filter === "all" || category === filter;
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  // Galería y Lightbox de proyectos
  const overlay = document.getElementById("galleryOverlay");
  if (overlay) {
    const galleryTriggers = document.querySelectorAll(
      ".gallery-toggle, .project-card-media, .project-gallery-btn"
    );
    const closeBtn = overlay.querySelector(".gallery-close");
    const galleryItems = Array.from(overlay.querySelectorAll(".gallery-item"));
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = lightbox?.querySelector("img");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const lightboxClose = lightbox?.querySelector(".lightbox-close");
    const lightboxPrev = lightbox?.querySelector(".lightbox-prev");
    const lightboxNext = lightbox?.querySelector(".lightbox-next");

    const slides = galleryItems.map((item) => {
      const img = item.querySelector("img");
      const caption = item.querySelector("figcaption")?.textContent?.trim() || img?.alt || "";
      return {
        src: img?.getAttribute("src") || "",
        alt: img?.getAttribute("alt") || caption,
        caption,
      };
    });

    let currentIndex = -1;
    let touchStartX = 0;

    function isLightboxOpen() {
      return lightbox && lightbox.getAttribute("aria-hidden") === "false";
    }

    function openGallery() {
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      if (!lightbox || !lightboxImg) return;
      lightbox.setAttribute("aria-hidden", "true");
      lightboxImg.src = "";
      if (overlay.getAttribute("aria-hidden") === "true") {
        document.body.style.overflow = "";
      }
    }

    function closeGallery() {
      closeLightbox();
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function openLightboxByIndex(index) {
      if (!lightbox || !lightboxImg || slides.length === 0) return;
      currentIndex = (index + slides.length) % slides.length;
      const slide = slides[currentIndex];
      const wasClosed = !isLightboxOpen();

      const updateSlide = () => {
        lightboxImg.src = slide.src;
        lightboxImg.alt = slide.alt;
        if (lightboxCaption) lightboxCaption.textContent = slide.caption;
        if (lightboxCounter) lightboxCounter.textContent = `${currentIndex + 1} / ${slides.length}`;
        requestAnimationFrame(() => {
          lightboxImg.style.opacity = "1";
          lightboxImg.style.transform = "scale(1)";
        });
      };

      const preload = new Image();
      preload.src = slide.src;
      preload.onload = () => {
        lightboxImg.style.opacity = "0";
        lightboxImg.style.transform = "scale(0.97)";
        if (wasClosed) {
          lightbox.setAttribute("aria-hidden", "false");
          document.body.style.overflow = "hidden";
          updateSlide();
        } else {
          setTimeout(updateSlide, 180);
        }
      };
    }

    galleryTriggers.forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        openGallery();
      });
      if (trigger.classList.contains("project-card-media")) {
        trigger.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openGallery();
          }
        });
      }
    });

    closeBtn?.addEventListener("click", closeGallery);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) {
        closeGallery();
      }
    });

    galleryItems.forEach((item, idx) => {
      item.addEventListener("click", () => openLightboxByIndex(idx));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightboxByIndex(idx);
        }
      });
    });

    lightboxPrev?.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightboxByIndex(currentIndex - 1);
    });

    lightboxNext?.addEventListener("click", (e) => {
      e.stopPropagation();
      openLightboxByIndex(currentIndex + 1);
    });

    lightboxClose?.addEventListener("click", (e) => {
      e.stopPropagation();
      closeLightbox();
    });

    lightbox?.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    lightbox?.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0]?.screenX || 0;
      },
      { passive: true }
    );

    lightbox?.addEventListener(
      "touchend",
      (e) => {
        const deltaX = (e.changedTouches[0]?.screenX || 0) - touchStartX;
        if (Math.abs(deltaX) > 45) {
          openLightboxByIndex(deltaX > 0 ? currentIndex - 1 : currentIndex + 1);
        }
      },
      { passive: true }
    );

    document.addEventListener("keydown", (e) => {
      if (isLightboxOpen()) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") openLightboxByIndex(currentIndex - 1);
        if (e.key === "ArrowRight") openLightboxByIndex(currentIndex + 1);
      } else if (overlay.getAttribute("aria-hidden") === "false" && e.key === "Escape") {
        closeGallery();
      }
    });
  }

  // SkillTree y barra de progreso en pages/experiencias.html
  const skillNodes = document.querySelectorAll(".skill-node");
  const skillLineProgress = document.getElementById("skillLineProgress");
  const nodesContainer = document.getElementById("nodesContainer");

  if (skillNodes.length > 0) {
    const nodeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
          }
        });
      },
      { threshold: 0.14 }
    );
    skillNodes.forEach((node) => nodeObserver.observe(node));

    function updateTimelineProgress() {
      if (!skillLineProgress || !nodesContainer) return;
      const rect = nodesContainer.getBoundingClientRect();
      const viewportTrigger = window.innerHeight * 0.72;
      const progress = Math.min(1, Math.max(0, (viewportTrigger - rect.top) / rect.height));
      skillLineProgress.style.transform = `scaleY(${progress})`;
    }

    window.addEventListener("scroll", updateTimelineProgress, { passive: true });
    window.addEventListener("resize", updateTimelineProgress, { passive: true });
    updateTimelineProgress();
  }

  const growthFill = document.getElementById("growthProgressFill");
  if (growthFill) {
    const targetProgress = growthFill.getAttribute("data-progress") || "75%";
    const growthObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            growthFill.style.width = targetProgress;
            growthObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );
    growthObserver.observe(growthFill);
  }
})();

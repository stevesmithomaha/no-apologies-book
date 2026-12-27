(() => {
  const toast = document.getElementById("toast");
  const shareBtn = document.getElementById("share-btn");
  const navToggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("site-nav");
  const bannerBtn = document.getElementById("banner-open");
  const lightbox = document.getElementById("lightbox");
  const lightboxClose = document.getElementById("lightbox-close");

  const showToast = (message) => {
    if (shareBtn) {
      if (!shareBtn.dataset.label) shareBtn.dataset.label = shareBtn.textContent;
      shareBtn.textContent = message;
    }
    if (toast) {
      toast.textContent = message;
      toast.hidden = false;
    }
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => {
      if (shareBtn?.dataset.label) shareBtn.textContent = shareBtn.dataset.label;
      if (toast) toast.hidden = true;
    }, 2200);
  };

  const copyLink = async () => {
    const url = window.location.href.split("#")[0];
    try {
      if (navigator.share) {
        await navigator.share({
          title: "No Apologies: The Book",
          text: "No Apologies by Katherine Brodsky",
          url,
        });
        showToast("Share sheet opened");
        return;
      }
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }

    try {
      await navigator.clipboard.writeText(url);
      showToast("Link copied");
    } catch {
      const field = document.createElement("textarea");
      field.value = url;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
      showToast("Link copied");
    }
  };

  shareBtn?.addEventListener("click", copyLink);

  const setFilter = (group, value) => {
    const buttons = document.querySelectorAll(`[data-filter-group="${group}"]`);
    const items = document.querySelectorAll(`[data-filter-item="${group}"]`);
    buttons.forEach((btn) => {
      const active = btn.dataset.filter === value;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    items.forEach((item) => {
      const tags = (item.dataset.tags || "").split(/\s+/);
      const show = value === "all" || tags.includes(value);
      item.hidden = !show;
    });
  };

  document.querySelectorAll("[data-filter-group]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setFilter(btn.dataset.filterGroup, btn.dataset.filter);
    });
  });

  const closeNav = () => {
    nav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  };

  navToggle?.addEventListener("click", () => {
    const open = nav?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  const openLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    lightboxClose?.focus();
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    bannerBtn?.focus();
  };

  bannerBtn?.addEventListener("click", openLightbox);
  lightboxClose?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      closeNav();
    }
  });

  const sections = ["buy", "authors-note", "synopsis", "press"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];

  const setActive = () => {
    const y = window.scrollY + 120;
    let current = null;
    sections.forEach((section) => {
      if (section.offsetTop <= y) current = section.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", Boolean(current) && link.getAttribute("href") === `#${current}`);
    });
  };

  window.addEventListener("scroll", setActive, { passive: true });
  setActive();
})();

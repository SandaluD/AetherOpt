(() => {
  const PROFILES = {
    normal: {
      badge: "FREE · SAFE",
      badgeClass: "mk-badge cyan",
      title: "Normal Optimize",
      subtitle: "Safe surface speed & instant RAM/junk cleanup",
      count: "9 tweaks",
      cpu: 56,
      net: 48,
      depth: 36,
      bullets: [
        "Purges temp files, shader cache & browser bloat",
        "Safe RAM working-set trim without closing apps",
        "SSD ReTrim, DNS flush & Windows Game Mode"
      ]
    },
    gaming: {
      badge: "PRO · LOW LATENCY",
      badgeClass: "mk-badge green",
      title: "Gaming Optimize",
      subtitle: "Built for higher 1% low FPS & stable ping",
      count: "19 tweaks",
      cpu: 86,
      net: 90,
      depth: 74,
      bullets: [
        "Ultimate Power Plan + Win32Priority 0x26 boost",
        "HAGS enabled, Xbox Game DVR disabled, GPU priority",
        "Nagle Off & Windows network throttling removed"
      ]
    },
    beta: {
      badge: "PRO · UNRESTRICTED",
      badgeClass: "mk-badge rose",
      title: "Beta Optimization",
      subtitle: "Maximum unlocked tuning + 1-click Reset to default",
      count: "29 tweaks",
      cpu: 100,
      net: 100,
      depth: 100,
      bullets: [
        "Unhides Core Parking & disables Power Throttling",
        "Locks kernel drivers in RAM & disables DWM MPO",
        "QoS 0% reserve, NTFS boost & Auto-Backup rollback"
      ]
    }
  };

  const SHOTS = [
    { src: "assets/aetheropt-free.png", caption: "Free Edition — Normal Optimize & Live Telemetry" },
    { src: "assets/aetheropt-premium.png", caption: "Premium Edition — Gaming, Beta & Screen Overlay" }
  ];

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._id);
    showToast._id = setTimeout(() => t.classList.remove("show"), 2500);
  }

  document.addEventListener("DOMContentLoaded", () => {
    // Scroll Progress & Mobile Dock visibility
    const scrollLine = document.getElementById("scrollLine");
    const mobileDock = document.getElementById("mobileDock");
    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (scrollLine) scrollLine.style.width = `${Math.min(100, (y / max) * 100)}%`;
      if (mobileDock) {
        const show = y > 380 && y < max - 120;
        mobileDock.classList.toggle("visible", show);
        mobileDock.setAttribute("aria-hidden", String(!show));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile Menu Drawer
    const navToggle = document.getElementById("navToggle");
    const mobileDrawer = document.getElementById("mobileDrawer");
    if (navToggle && mobileDrawer) {
      const closeDrawer = () => {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
        mobileDrawer.hidden = true;
      };
      navToggle.addEventListener("click", () => {
        const open = navToggle.getAttribute("aria-expanded") === "true";
        navToggle.setAttribute("aria-expanded", String(!open));
        navToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
        mobileDrawer.hidden = open;
      });
      mobileDrawer.querySelectorAll("a").forEach(a => a.addEventListener("click", closeDrawer));
    }

    // Hero Interactive Profile Switcher
    const simTabs = document.querySelectorAll(".sim-tab");
    const simBadge = document.getElementById("simBadge");
    const simTitle = document.getElementById("simTitle");
    const simSubtitle = document.getElementById("simSubtitle");
    const simCount = document.getElementById("simCount");
    const barCpu = document.getElementById("barCpu");
    const barNet = document.getElementById("barNet");
    const barDepth = document.getElementById("barDepth");
    const simBullets = document.getElementById("simBullets");

    simTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        const d = PROFILES[tab.dataset.mode];
        if (!d) return;
        simTabs.forEach(t => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        simBadge.className = d.badgeClass;
        simBadge.textContent = d.badge;
        simTitle.textContent = d.title;
        simSubtitle.textContent = d.subtitle;
        simCount.textContent = d.count;
        barCpu.style.width = `${d.cpu}%`;
        barNet.style.width = `${d.net}%`;
        barDepth.style.width = `${d.depth}%`;
        simBullets.innerHTML = d.bullets.map(b => `<li>${b}</li>`).join("");
      });
    });

    // Edition Filter (Both / Free / Premium)
    const shotsGrid = document.getElementById("shotsGrid");
    const shotCards = document.querySelectorAll(".shot-card");
    document.querySelectorAll(".ef-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.show;
        document.querySelectorAll(".ef-btn").forEach(b => b.classList.toggle("active", b === btn));
        shotsGrid.classList.toggle("single", filter !== "all");
        shotCards.forEach(card => {
          const match = filter === "all" || card.dataset.edition === filter;
          card.classList.toggle("hidden-shot", !match);
        });
      });
    });

    // Interactive Lightbox with Prev / Next
    let lbIndex = 0;
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImg");
    const lbCap = document.getElementById("lbCaption");
    const openShot = (idx) => {
      lbIndex = (idx + SHOTS.length) % SHOTS.length;
      lbImg.src = SHOTS[lbIndex].src;
      lbCap.textContent = SHOTS[lbIndex].caption;
      lb.classList.remove("hidden");
    };

    document.querySelectorAll(".zoomable").forEach(img => {
      img.addEventListener("click", () => openShot(Number(img.dataset.index || 0)));
    });

    document.getElementById("lbPrev")?.addEventListener("click", (e) => {
      e.stopPropagation();
      openShot(lbIndex - 1);
    });
    document.getElementById("lbNext")?.addEventListener("click", (e) => {
      e.stopPropagation();
      openShot(lbIndex + 1);
    });
    document.getElementById("lbClose")?.addEventListener("click", () => lb.classList.add("hidden"));
    lb.addEventListener("click", (e) => {
      if (e.target === lb) lb.classList.add("hidden");
    });
    document.addEventListener("keydown", (e) => {
      if (lb.classList.contains("hidden")) return;
      if (e.key === "Escape") lb.classList.add("hidden");
      else if (e.key === "ArrowLeft") openShot(lbIndex - 1);
      else if (e.key === "ArrowRight") openShot(lbIndex + 1);
    });

    // One-Click Copy SHA-256 with Inline Button Feedback
    const btnSha = document.getElementById("btnCopySha");
    btnSha?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btnSha.dataset.sha);
        btnSha.textContent = "Copied ✓";
        showToast("SHA-256 checksum copied.");
        setTimeout(() => { btnSha.textContent = "Copy"; }, 1800);
      } catch {
        showToast("Copy SHA-256 manually.");
      }
    });

    ["btnSetupDownload", "btnMobileMenuSetup"].forEach(id => {
      document.getElementById(id)?.addEventListener("click", () => {
        showToast("Downloading AetherOptSetup.exe (1.2v)...");
      });
    });

    // Scroll Reveal
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    document.querySelectorAll(".scroll-reveal").forEach(el => io.observe(el));
  });
})();

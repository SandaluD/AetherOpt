(() => {
  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(showToast._id);
    showToast._id = setTimeout(() => t.classList.remove("show"), 2600);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const lb = document.getElementById("lightbox");
    const lbImg = document.getElementById("lightboxImg");

    document.querySelectorAll(".zoomable").forEach(img => {
      img.addEventListener("click", () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lb.classList.remove("hidden");
      });
    });

    lb.addEventListener("click", () => lb.classList.add("hidden"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lb.classList.add("hidden");
    });

    document.getElementById("btnCopySha").addEventListener("click", async (e) => {
      try {
        await navigator.clipboard.writeText(e.target.dataset.sha);
        showToast("SHA-256 checksum copied.");
      } catch {
        showToast("Copy SHA-256 manually.");
      }
    });

    document.getElementById("btnSetupDownload").addEventListener("click", () => {
      showToast("Downloading AetherOptSetup.exe...");
    });

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".scroll-reveal").forEach(el => io.observe(el));
  });
})();

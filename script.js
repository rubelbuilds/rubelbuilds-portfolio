// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "auto", block: "start" });
    }
  });
});

// Automatic footer year
const footer = document.querySelector("footer p");

if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} RubelBuilds. All rights reserved.`;
}

// Mobile Project Card Touch Glow
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("pointerdown", () => {
    card.classList.add("touch-glow");
  });

  const removeGlow = () => {
    setTimeout(() => {
      card.classList.remove("touch-glow");
    }, 700);
  };

  card.addEventListener("pointerup", removeGlow);
  card.addEventListener("pointercancel", removeGlow);
  card.addEventListener("pointerleave", removeGlow);
});

// Project Card Touch Ripple
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("pointerdown", event => {
    const rect = card.getBoundingClientRect();

    const ripple = document.createElement("span");
    ripple.className = "ripple-effect";

    const size = Math.max(rect.width, rect.height);

    ripple.style.width = size + "px";
    ripple.style.height = size + "px";
    ripple.style.left = (event.clientX - rect.left - size / 2) + "px";
    ripple.style.top = (event.clientY - rect.top - size / 2) + "px";

    card.appendChild(ripple);

    setTimeout(() => ripple.remove(), 700);
  });
});


// Back To Top Controller
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
  window.addEventListener("scroll", () => {
    backToTopButton.classList.toggle(
      "show",
      window.scrollY > 300
    );
  });

  backToTopButton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "auto" });
  });
}


// Scroll Progress Controller
const scrollProgress = document.getElementById("scrollProgress");

if (scrollProgress) {
  window.addEventListener("scroll", () => {
    const scrollableHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollableHeight > 0
      ? (window.scrollY / scrollableHeight) * 100
      : 0;

    scrollProgress.style.width = progress + "%";
  });
}

// Preloader Controller
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");

  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("hide");
    }, 500);
  }
});

// Contact Form EmailJS Integration
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const status = document.getElementById("formStatus");
    const submitButton = contactForm.querySelector('button[type="submit"]');

    submitButton.disabled = true;
    status.textContent = "Sending message...";

    try {
      await emailjs.sendForm("service_odaa194", "template_fthrdrp", contactForm);
      status.textContent = "Message sent successfully!";
      contactForm.reset();
    } catch (error) {
      console.error("EmailJS error:", error);
      status.textContent = "EmailJS Error: " + (error.text || error.message || JSON.stringify(error));
    } finally {
      submitButton.disabled = false;
    }
  });
}

// Initialize EmailJS
if (window.emailjs) emailjs.init({ publicKey: "lurzgf_0Cea158vdh" });

// Dark / Light Theme Toggle (persistent)
(function () {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;
  const label = toggle.querySelector(".theme-toggle-label");
  const icon = toggle.querySelector("span[aria-hidden]");
  function applyTheme(theme, save) {
    document.documentElement.dataset.theme = theme;
    const isLight = theme === "light";
    toggle.setAttribute("aria-pressed", String(isLight));
    toggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
    if (label) label.textContent = isLight ? "Dark" : "Light";
    if (icon) icon.innerHTML = isLight ? "&#9790;" : "&#9728;";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", isLight ? "#eef3ff" : "#070a16");
    if (save) {
      try { localStorage.setItem("rubelbuilds-theme", theme); } catch (e) {}
    }
  }
  applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark", false);
  toggle.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light", true);
  });
})();

// Project Filter + Search + Details Modal (v5)
(function () {
  const cards = Array.from(document.querySelectorAll(".project-card[data-category]"));
  const buttons = Array.from(document.querySelectorAll(".filter-btn"));
  const search = document.getElementById("projectSearch");
  const count = document.getElementById("projectCount");
  const empty = document.getElementById("projectEmpty");
  if (!cards.length) return;
  let activeFilter = "all";

  function applyFilter() {
    const q = (search ? search.value : "").trim().toLowerCase();
    let shown = 0;
    cards.forEach(card => {
      const cats = (card.dataset.category || "").split(" ");
      const text = card.textContent.toLowerCase();
      const ok = (activeFilter === "all" || cats.includes(activeFilter)) && (!q || text.includes(q));
      card.hidden = !ok;
      if (ok) shown++;
    });
    if (count) count.textContent = "Showing " + shown + " of " + cards.length + " projects";
    if (empty) empty.hidden = shown !== 0;
  }
  buttons.forEach(btn => btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.toggle("active", b === btn));
    activeFilter = btn.dataset.filter || "all";
    applyFilter();
  }));
  if (search) search.addEventListener("input", applyFilter);
  applyFilter();

  const details = {
    "JONAS": { version: "Latest build", features: ["Gemini AI chat with long-term memory", "Bengali voice wake word — just say Jonas", "Phone control: apps, torch, volume, alarm", "YouTube song play by voice command", "Animated AI face with listening / thinking / speaking states"] },
    "RubelBuilds Portfolio": { version: "Live website", features: ["Project filter and search", "Dark / light theme", "Skills, stats and APK download section", "Working contact form", "SEO and social sharing preview"] },
    "DEVKIT": { version: "v1.1.0", features: ["JSON Formatter and validator", "Base64 and URL encode / decode", "UUID generator", "Password strength checker", "Text case, colour code and timestamp converters", "Fully offline, no internet needed"] },
    "NOVA AI": { version: "Live website", features: ["AI Chat with web search and source links", "Code Explainer and Code Generator", "Text Summarizer", "Developer Assistant", "Chat history, copy answer, mobile UI"] },
    "Expense Tracker": { version: "v1.0.0", features: ["Add, edit and delete expenses", "Monthly totals, daily average, top category", "Category and last-6-months charts", "CSV export, JSON backup and restore", "Web + Android APK, data stays on device"] },
    "SKYCAST": { version: "v1.0.0", features: ["Live weather and current location", "7-day and hourly forecast", "City search", "Humidity, wind, UV, sunrise and sunset", "Web + Android APK, no API key needed"] },
    "NOTEVA": { version: "Latest release", features: ["Autosave notes with pin, favourite and archive", "Markdown editor with preview", "Categories, folders and tags", "To-do checklists, reminders, daily notes", "Offline web + Android APK, TXT export and backup"] },
    "Habit Tracker": { version: "Live website", features: ["Daily check-ins and streaks", "Weekly and monthly charts", "Categories and stats", "Export and import JSON"] },
    "QR Generator": { version: "Live website", features: ["QR for text, links, WiFi, email, phone and SMS", "Custom colours and sizes", "Download PNG", "Works offline in the browser"] },
    "Pomodoro Timer": { version: "Live website", features: ["25 / 5 / 15 presets and custom durations", "Progress ring and session counter", "Sound and browser notifications", "Daily focus stats"] },
    "PDF Reader": { version: "Latest release", features: ["Open PDF files from your device", "Page thumbnails and go-to-page", "Zoom, fit width and rotate", "Full-text search with highlights", "Offline web + Android APK, files stay on device"] },
    "Video to MP3": { version: "Live website", features: ["Convert MP4, WebM, MOV and more to MP3", "Bitrate choice 64 to 320 kbps", "Optional trim start and end", "Live progress, play and download result", "Runs in browser, files never uploaded"] },
    "Video Downloader": { version: "Android APK", features: ["YouTube, Facebook and Instagram links", "Quality up to 4K when the source has it", "Audio MP3 option", "Share a video to the app to paste the link", "Saves to Download/RubelDownloader"] },
    "Rubel Media Player": { version: "v1.0.0", features: ["MP4, MKV, WebM, MOV and stream URLs (HLS/DASH/RTSP)", "AC3/EAC3/DTS audio via FFmpeg decoder", "Embedded + external SRT/VTT subtitles, audio track switch", "Pinch zoom, pan, Fit/Fill/Crop/Stretch, landscape on play", "Speed 0.25x-3x, gestures, PiP, resume, liquid glass themes"] },
  };
  const catNames = { android: "Android App", web: "Web App", ai: "AI Project", devtools: "Developer Tool" };
  const modal = document.getElementById("projectModal");
  if (!modal) return;
  const modalImage = document.getElementById("modalImage");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalMeta = document.getElementById("modalMeta");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalTags = document.getElementById("modalTags");
  const modalActions = document.getElementById("modalActions");

  function openModal(card) {
    const title = card.dataset.title || "";
    const info = details[title] || { version: "", features: [] };
    const img = card.querySelector(".project-image");
    if (img) { modalImage.src = img.src; modalImage.alt = title; modalImage.parentElement.hidden = false; }
    else modalImage.parentElement.hidden = true;
    modalTitle.textContent = title;
    const desc = card.querySelector("p");
    modalDesc.textContent = desc ? desc.textContent : "";
    const cats = (card.dataset.category || "").split(" ").map(c => catNames[c] || c).join(" · ");
    modalMeta.textContent = cats + (info.version ? "  •  " + info.version : "");
    modalFeatures.innerHTML = "";
    info.features.forEach(f => { const li = document.createElement("li"); li.textContent = f; modalFeatures.appendChild(li); });
    modalTags.innerHTML = "";
    card.querySelectorAll(".tags span").forEach(t => { const s = document.createElement("span"); s.textContent = t.textContent; modalTags.appendChild(s); });
    modalActions.innerHTML = "";
    card.querySelectorAll(".project-actions a").forEach(a => {
      const link = document.createElement("a");
      link.href = a.href; link.target = "_blank"; link.rel = "noopener"; link.textContent = a.textContent;
      modalActions.appendChild(link);
    });
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".modal-close").focus();
  }
  function closeModal() { modal.hidden = true; document.body.classList.remove("modal-open"); }
  modal.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeModal));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  cards.forEach(card => {
    const actions = card.querySelector(".project-actions");
    if (actions) {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "details-btn"; btn.textContent = "Details";
      btn.addEventListener("click", () => openModal(card));
      actions.prepend(btn);
    }
    const media = card.querySelector(".project-media");
    if (media) { media.style.cursor = "pointer"; media.addEventListener("click", () => openModal(card)); }
  });
})();

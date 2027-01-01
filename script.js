// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// Automatic footer year
const footer = document.querySelector("footer p");

if (footer) {
  footer.textContent =
    `© ${new Date().getFullYear()} RubelBuilds. All rights reserved.`;
}

// Scroll Reveal Controller
document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(
    "section, .project-card"
  );

  elements.forEach(element => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  elements.forEach(element => observer.observe(element));
});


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
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}


// Animated Hero Typing Effect
const typingElement = document.getElementById("typingText");

if (typingElement) {
  const typingWords = [
    "Building Digital Experiences.",
    "Creating Android Apps.",
    "Exploring Artificial Intelligence.",
    "Turning Ideas Into Reality."
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {
    const currentWord = typingWords[wordIndex];

    typingElement.textContent = currentWord.substring(0, charIndex);

    if (!deleting && charIndex < currentWord.length) {
      charIndex++;
      setTimeout(typeEffect, 90);
    } else if (!deleting) {
      deleting = true;
      setTimeout(typeEffect, 1300);
    } else if (charIndex > 0) {
      charIndex--;
      setTimeout(typeEffect, 45);
    } else {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
      setTimeout(typeEffect, 350);
    }
  }

  typeEffect();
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
emailjs.init({ publicKey: "lurzgf_0Cea158vdh" });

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

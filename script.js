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


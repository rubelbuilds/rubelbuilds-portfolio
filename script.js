
// RubelBuilds Portfolio

document.addEventListener("DOMContentLoaded", () => {

  // Current year in footer
  const footer = document.querySelector("footer p");

  if (footer) {
    footer.textContent =
      `© ${new Date().getFullYear()} RubelBuilds. All rights reserved.`;
  }

  // Smooth navigation
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
      const target = document.querySelector(link.getAttribute("href"));

      if (target) {
        event.preventDefault();
        target.scrollIntoView({
          behavior: "smooth"
        });
      }
    });
  });

  console.log("RubelBuilds Portfolio Loaded Successfully!");
});

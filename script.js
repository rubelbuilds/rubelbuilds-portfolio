// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (event) {
    const target = document.querySelector(this.getAttribute("href"));

    if (target) {
      event.preventDefault();
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// Footer year
const year = document.querySelector("footer p");

if (year) {
  year.textContent = `© ${new Date().getFullYear()} RubelBuilds. All rights reserved.`;
}

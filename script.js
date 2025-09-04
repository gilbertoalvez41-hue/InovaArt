document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".fade-in, .slide-in");
  function checkVisibility() {
    const triggerBottom = window.innerHeight * 0.85;
    elements.forEach(el => {
      const box = el.getBoundingClientRect().top;
      if (box < triggerBottom) {
        el.classList.add("show");
      }
    });
  }
  window.addEventListener("scroll", checkVisibility);
  checkVisibility();
});
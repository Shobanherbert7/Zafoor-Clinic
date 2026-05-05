(() => {
  const slider = document.querySelector(".slider");
  if (!slider) return;

  const slides = Array.from(slider.querySelectorAll(".slide"));
  const prevBtn = slider.querySelector("[data-slider-prev]");
  const nextBtn = slider.querySelector("[data-slider-next]");
  let index = 0;

  const showSlide = (nextIndex) => {
    index = (nextIndex + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const isActive = i === index;
      slide.classList.toggle("active", isActive);
      slide.setAttribute("aria-hidden", String(!isActive));
    });
  };

  prevBtn?.addEventListener("click", () => showSlide(index - 1));
  nextBtn?.addEventListener("click", () => showSlide(index + 1));

  slider.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(index - 1);
    if (event.key === "ArrowRight") showSlide(index + 1);
  });

  setInterval(() => showSlide(index + 1), 6500);
})();

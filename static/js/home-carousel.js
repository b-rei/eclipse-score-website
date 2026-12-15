(() => {
  const carousel = document.querySelector(".score-home-carousel");
  if (!carousel) return;

  const slides = [...carousel.querySelectorAll("[data-carousel-slide]")];
  const dots = [...carousel.querySelectorAll("[data-carousel-dot]")];
  if (slides.length < 2) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let activeIndex = 0;
  let timer = null;

  const syncDots = () => {
    dots.forEach((dot, position) => dot.setAttribute("aria-selected", String(position === activeIndex)));
  };

  const settle = () => {
    slides.forEach((slide, position) => {
      const active = position === activeIndex;
      slide.hidden = !active;
      slide.inert = !active;
      slide.setAttribute("aria-hidden", String(!active));
      slide.classList.toggle("is-active", active);
      slide.classList.toggle("is-instant", active);
    });
    syncDots();
  };

  settle();

  const show = index => {
    const nextIndex = (index + slides.length) % slides.length;
    if (nextIndex === activeIndex) {
      syncDots();
      return;
    }

    const previous = slides[activeIndex];
    const next = slides[nextIndex];
    const instant = reduceMotion.matches || document.hidden;
    activeIndex = nextIndex;
    previous.classList.remove("is-instant");
    next.classList.remove("is-instant");
    next.hidden = false;
    next.inert = false;
    next.setAttribute("aria-hidden", "false");
    previous.inert = true;
    previous.setAttribute("aria-hidden", "true");
    next.classList.remove("is-active");
    if (instant) next.classList.add("is-instant");
    void next.offsetWidth;
    next.classList.add("is-active");
    previous.classList.remove("is-active");
    syncDots();

    const finish = event => {
      if (event && event.propertyName !== "opacity") return;
      previous.removeEventListener("transitionend", finish);
      if (previous !== slides[activeIndex]) previous.hidden = true;
    };

    if (instant) {
      previous.hidden = true;
      return;
    }

    previous.addEventListener("transitionend", finish);
  };

  const stop = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
  };

  const start = () => {
    stop();
    if (!reduceMotion.matches) timer = window.setInterval(() => show(activeIndex + 1), 30000);
  };

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      show(index);
      start();
    });
  });

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else {
      settle();
      start();
    }
  });
  if (reduceMotion.addEventListener) {
    reduceMotion.addEventListener("change", () => {
      if (reduceMotion.matches) settle();
      start();
    });
  }

  start();
})();

/* ========= Reveal On Scroll ========= */
const revealElements = document.querySelectorAll(".reveal");

const observerOptions = {
  root: null,
  threshold: 0.15,
};

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

revealElements.forEach(el => revealObserver.observe(el));

/* ========= Smooth Scroll ========= */
document.documentElement.style.scrollBehavior = "smooth";

/* ========= Hero Parallax ========= */
window.addEventListener("scroll", () => {
  const scrolled = window.scrollY;
  document.querySelectorAll(".hero").forEach(hero => {
    hero.style.backgroundPositionY = `${scrolled * 0.25}px`;
  });
});

/* ========= Card & Social Hover Motion ========= */
document.querySelectorAll(".card, .social-box").forEach(el => {
  el.addEventListener("mousemove", e => {
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    el.style.transform = `
      perspective(600px)
      rotateX(${(-y / 20)}deg)
      rotateY(${(x / 20)}deg)
      translateY(-8px)
    `;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "translateY(0)";
  });
});

/* ========= Page Load Fade ========= */
window.addEventListener("load", () => {
  document.body.style.opacity = 0;
  document.body.style.transition = "opacity 1.2s ease";
  requestAnimationFrame(() => {
    document.body.style.opacity = 1;
  });
});
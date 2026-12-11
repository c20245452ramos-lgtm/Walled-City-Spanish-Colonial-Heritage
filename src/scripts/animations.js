import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();
const refreshButton = document.querySelector("[data-scroll-refresh]");

refreshButton?.addEventListener("click", () => {
  const scrollPosition = window.scrollY;
  const root = document.documentElement;
  const previousScrollBehavior = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";

  try {
    ScrollTrigger.refresh();
  } finally {
    window.scrollTo(0, scrollPosition);
    root.style.scrollBehavior = previousScrollBehavior;
  }

  // Keep ScrollTrigger's cached position in sync with the restored page scroll.
  ScrollTrigger.update();
  refreshButton.classList.remove("is-refreshing");
  void refreshButton.offsetWidth;
  refreshButton.classList.add("is-refreshing");
});

refreshButton?.addEventListener("animationend", () => {
  refreshButton.classList.remove("is-refreshing");
});

motion.add("(prefers-reduced-motion: no-preference)", () => {
  const hero = document.querySelector("[data-home-hero]");
  const pageHeader = document.querySelector("[data-page-header]");
  const progress = document.querySelector("#reading-progress");

  if (hero) {
    gsap
      .timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
      .from("[data-hero-kicker]", { y: 18, opacity: 0 })
      .from("[data-hero-title]", { y: 36, opacity: 0, duration: 1 }, "-=0.55")
      .from("[data-hero-intro]", { y: 20, opacity: 0 }, "-=0.55")
      .from("[data-hero-actions]", { y: 16, opacity: 0 }, "-=0.55")
      .from("[data-hero-footnote]", { opacity: 0, duration: 0.5 }, "-=0.35");
  }

  if (pageHeader) {
    gsap.from(pageHeader.querySelector(".page-header-content"), {
      y: 32,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
    });
  }

  gsap.utils.toArray(".reveal").forEach((element) => {
    gsap.from(element, {
      y: 28,
      opacity: 0,
      duration: 0.75,
      ease: "power2.out",
      scrollTrigger: {
        trigger: element,
        start: "top 88%",
        once: true,
      },
    });
  });

  if (progress) {
    gsap.to(progress, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.2,
      },
    });
  }

  return () => {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
});

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const motion = gsap.matchMedia();
const textRevealButton = document.querySelector("[data-text-reveal]");

textRevealButton?.addEventListener("click", () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const textTargets = gsap.utils.toArray(
    "main h1, main h2, main h3, main .eyebrow, main p, main li, main .hero-footnote",
  );
  const pageHeaderContent = document.querySelector(".page-header-content");

  if (pageHeaderContent) {
    gsap.killTweensOf(pageHeaderContent);
    gsap.set(pageHeaderContent, { clearProps: "transform,opacity" });
  }

  gsap.killTweensOf(textTargets);
  gsap.set(textTargets, { clearProps: "transform,opacity" });
  gsap.fromTo(
    textTargets,
    { y: 14, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.35,
      stagger: 0.04,
      ease: "power2.out",
      clearProps: "transform,opacity",
      overwrite: "auto",
    },
  );

  textRevealButton.classList.remove("is-replaying");
  void textRevealButton.offsetWidth;
  textRevealButton.classList.add("is-replaying");
});

textRevealButton?.addEventListener("animationend", () => {
  textRevealButton.classList.remove("is-replaying");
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

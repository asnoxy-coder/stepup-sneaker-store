const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let lenis;
let scrollFrame;
let entrance;

function scroll(time) {
  lenis.raf(time);
  scrollFrame = requestAnimationFrame(scroll);
}

function startMotion() {
  if (reducedMotion.matches) return;

  if (typeof gsap !== "undefined" && !entrance) {
    entrance = gsap.from("[data-enter]", {
      y: 22,
      opacity: 0,
      duration: 0.65,
      stagger: 0.1,
      ease: "power2.out",
    });
  }

  if (typeof Lenis !== "undefined" && !lenis) {
    lenis = new Lenis({ anchors: true });
    scrollFrame = requestAnimationFrame(scroll);
  }
}

function updateMotionPreference() {
  if (reducedMotion.matches) {
    if (entrance) entrance.progress(1);
    if (lenis) {
      cancelAnimationFrame(scrollFrame);
      lenis.destroy();
      lenis = undefined;
    }
  } else {
    startMotion();
  }
}

if (typeof gsap === "undefined") console.warn("GSAP failed to load: animation disabled.");
if (typeof Lenis === "undefined") console.warn("Lenis failed to load: falling back to native scrolling.");
reducedMotion.addEventListener("change", updateMotionPreference);
startMotion();

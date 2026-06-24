import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CustomEase } from "gsap/CustomEase";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

let registered = false;

export function initGsap() {
  if (registered || typeof window === "undefined") return gsap;
  gsap.registerPlugin(ScrollTrigger, CustomEase, MotionPathPlugin);
  registered = true;

  // Custom eases
  CustomEase.create("spring", "M0,0 C0.1,0 0.1,1 0.5,1 0.9,1 0.9,0 1,0");
  CustomEase.create("reveal", "M0,0 C0.05,0 0.133,0.179 0.265,0.558 0.397,0.932 0.476,1 1,1");

  gsap.defaults({
    ease: "power3.out",
    duration: 0.8,
  });

  ScrollTrigger.config({
    ignoreMobileResize: true,
  });

  return gsap;
}

export { gsap, ScrollTrigger };

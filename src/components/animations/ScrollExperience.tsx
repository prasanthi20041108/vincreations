"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function ScrollExperience() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
    });

    const updateScroll = () => ScrollTrigger.update();
    const advanceLenis = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", updateScroll);
    gsap.ticker.add(advanceLenis);
    gsap.ticker.lagSmoothing(0);

    const heroTargets = gsap.utils.toArray<HTMLElement>("[data-hero-reveal]");
    if (heroTargets.length > 0) {
      gsap.fromTo(
        heroTargets,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.2,
        },
      );
    }

    const revealTargets = gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]");
    revealTargets.forEach((element) => {
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: 24 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    const parallaxTargets = gsap.utils.toArray<HTMLElement>("[data-parallax]");
    parallaxTargets.forEach((element) => {
      gsap.to(element, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: element,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });
    });

    ScrollTrigger.refresh();

    return () => {
      gsap.ticker.remove(advanceLenis);
      lenis.off("scroll", updateScroll);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return null;
}

"use client";

import Lenis from "lenis";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function LenisProvider({ children }) {
  const rAF = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.lagSmoothing(0);

    function raf(time) {
      lenis.raf(time);
      rAF.current = requestAnimationFrame(raf);
    }

    rAF.current = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rAF.current);
      lenis.destroy();
    };
  }, []);

  return children;
}

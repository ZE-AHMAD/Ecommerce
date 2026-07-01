"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import SplitType from "split-type";
import Image from "next/image";

const Hero = () => {
  const ref = useRef(null);
  const bgref = useRef(null);
  const contentRef = useRef(null);
  const arrowref = useRef(null);

  useGSAP(() => {
    const split = SplitType.create(".hero-text-reveal", {
      types: "chars",
    });

    const tl = gsap.timeline();

    tl.fromTo(
      bgref.current,
      {
        scale: 1.5,
        filter: "blur(20px)",
        opacity: 0,
      },
      {
        scale: 1,
        filter: "blur(0px)",
        opacity: 1,
        duration: 1.8,
        ease: "power3.out",
      }
    )
      .from(
        split.chars,
        {
          yPercent: 100,
          opacity: 0,
          stagger: 0.025,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=1.2"
      )
      .from(
        ".hero-fade",
        {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: "power3.out",
        },
        "-=0.5"
      );

    gsap.to(arrowref.current, {
      x: 8,
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    return () => {
      split.revert();
    };
  }, { scope: ref });

  return (
    <section
      ref={ref}
      className="relative flex h-screen w-full overflow-hidden"
    >
      <Image
        ref={bgref}
        src="/hero-mode.jpg"
        alt="Hero"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/30" />

      <div
        ref={contentRef}
        className="relative z-10 flex h-full w-full flex-col justify-between px-6 py-8 sm:px-10 lg:px-20 lg:py-25"
      >
        <div />

        <div className="max-w-2xl">
           <span className="hero-text-reveal block mb-4 text-[10px] uppercase tracking-[0.35em] text-white/40">
             Winter Collection 2026
           </span>

          <h1 className="hero-text-reveal text-5xl font-light leading-[0.9] tracking-[0.15em] text-white sm:text-6xl lg:text-7xl">
            Timeless
            <br />
            Elegance
          </h1>

          <p className="hero-fade mt-8 max-w-lg text-sm leading-7 text-white/70 lg:text-base">
            Crafted for those who appreciate refined tailoring, premium fabrics,
            and timeless silhouettes. Discover a collection where modern
            minimalism meets effortless luxury.
          </p>

          <div className="hero-fade mt-10 flex flex-wrap gap-5">
            <button className="border border-white px-8 py-4 text-xs uppercase tracking-[0.3em] text-white transition-all duration-500 hover:bg-white hover:text-black">
              Shop Collection
            </button>

            <button className="flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/70 transition-all duration-300 hover:text-white">
              <span>Explore Lookbook</span>
              <span ref={arrowref} className="inline-block">
                →
              </span>
            </button>
          </div>
        </div>

        <div className="hero-fade flex flex-col items-center justify-center text-xs uppercase tracking-[0.3em] text-white/60">
          <span className="animate-bounce">Scroll</span>
          <span className="animate-bounce">↓</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
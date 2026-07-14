"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SplitType from "split-type";
import { useRef } from "react";
import Image from "next/image";

const PageHero = ({ title, subtitle, description, image }) => {
  const ref = useRef(null);
  const bgRef = useRef(null);

  useGSAP(() => {
    const split = SplitType.create(".page-hero-title", {
      types: "chars",
    });

    const tl = gsap.timeline();

    tl.fromTo(
      bgRef.current,
      { scale: 1.3, opacity: 0 },
      { scale: 1, opacity: 1, duration: 1.6, ease: "power3.out" }
    )
      .from(
        split.chars,
        { yPercent: 100, opacity: 0, stagger: 0.02, duration: 0.8, ease: "power3.out" },
        "-=1"
      )
      .from(
        ".page-hero-sub",
        { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" },
        "-=0.4"
      )
      .from(
        ".page-hero-desc",
        { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" },
        "-=0.3"
      );
  }, { scope: ref });

  return (
    <section ref={ref} className="relative h-[70vh] w-full overflow-hidden lg:h-[80vh]">
      <Image
        ref={bgRef}
        src={image}
        alt={title}
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 flex h-full w-full flex-col justify-end px-6 pb-16 lg:px-16 lg:pb-24">
        <span className="page-hero-sub mb-3 block text-[10px] uppercase tracking-[0.35em] text-white/40">
          {subtitle}
        </span>
        <h1 className="page-hero-title text-5xl font-light tracking-[0.1em] text-white sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description && (
          <p className="page-hero-desc mt-4 max-w-lg text-sm leading-relaxed text-white/60 lg:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHero;

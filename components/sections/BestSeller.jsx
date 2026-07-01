"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: 1,
    title: "Merino Overcoat",
    number: "01",
    description: "Luxurious merino wool overcoat with a tailored silhouette.",
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80",
  },
  {
    id: 2,
    title: "Pleated Silk Gown",
    number: "02",
    description: "Elegant pleated silk gown for timeless sophistication.",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80",
  },
  {
    id: 3,
    title: "Italian Trousers",
    number: "03",
    description: "Expertly crafted Italian trousers with a modern fit.",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
  },
  {
    id: 4,
    title: "Textured Knit",
    number: "04",
    description: "Premium textured knitwear for refined comfort.",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
  },
  {
    id: 5,
    title: "Structured Tote",
    number: "05",
    description: "Architectural tote bag in smooth Italian leather.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
  },
  {
    id: 6,
    title: "Peak-Lapel Blazer",
    number: "06",
    description: "Sharp peak-lapel blazer for the discerning wardrobe.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    id: 7,
    title: "Cashmere Scarf",
    number: "07",
    description: "Ultra-soft cashmere scarf in pure neutral tones.",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80",
  },
  {
    id: 8,
    title: "Slim Chelsea Boot",
    number: "08",
    description: "Hand-finished Chelsea boot in polished leather.",
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80",
  },
];

const BestSeller = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useGSAP(() => {
    const track = trackRef.current;
    if (!track) return;

    const totalScroll = track.scrollWidth - window.innerWidth;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        pin: true,
        start: "top top",
        end: () => `+=${totalScroll}`,
        scrub: 1,
        invalidateOnRefresh: true,
      },
    });

    tl.from(".fc-sub", {
      y: 30,
      opacity: 0,
      duration: 0.2,
      ease: "none",
    })
      .from(".fc-heading", {
        y: 60,
        opacity: 0,
        duration: 0.3,
        ease: "none",
      }, "-=0.15")
      .to(track, {
        x: () => -totalScroll,
        ease: "none",
        duration: 0.5,
      }, "+=0.1");
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative w-full overflow-hidden bg-black">
      <div className="mx-auto max-w-7xl px-6 pt-24 sm:px-10 lg:px-20 lg:pt-32">
        <div className="mb-16 lg:mb-24">
          <span className="fc-sub block mb-4 text-[10px] text-center tracking-[0.35em] uppercase text-white/40">Our</span>
          <h2 className="fc-heading text-4xl text-center uppercase tracking-[0.12em] font-light md:text-5xl lg:text-6xl">Best Sells</h2>
        </div>
      </div>

      <div ref={trackRef} className="flex gap-10 px-6 sm:px-10 lg:px-20">
        {products.map((item, i) => (
          <div key={i} className="fc-card group relative cursor-pointer min-w-[350px] md:min-w-[400px] lg:min-w-[450px]">
            <div className="relative mb-6 h-[55vh] w-full overflow-hidden md:h-[65vh]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="fc-image object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/20 transition-opacity duration-500 group-hover:opacity-0" />
            </div>
            <div className="space-y-2">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30">
                {item.number}
              </span>
              <h3 className="text-2xl font-light tracking-[0.15em] text-white transition-colors duration-500 group-hover:text-white/60">
                {item.title}
              </h3>
              <p className="max-w-xs text-sm leading-relaxed text-white/50">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSeller;


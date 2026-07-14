"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

const collections = [
  {
    id: 1,
    title: "Autumn/Winter 2026",
    subtitle: "The New Silhouette",
    description: "A journey through texture and form, where heritage meets contemporary elegance.",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=80",
    link: "/collections/aw26",
  },
  {
    id: 2,
    title: "Spring/Summer 2026",
    subtitle: "Lightness of Being",
    description: "Effortless pieces crafted for warmth and movement, redefining summer sophistication.",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=900&q=80",
    link: "/collections/ss26",
  },
  {
    id: 3,
    title: "The Essential Edit",
    subtitle: "Timeless Foundation",
    description: "Core pieces that transcend seasons, built to form the backbone of a refined wardrobe.",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80",
    link: "/collections/essentials",
  },
  {
    id: 4,
    title: "Atelier Collection",
    subtitle: "Handcrafted Luxury",
    description: "Limited edition pieces handcrafted in our ateliers, where tradition meets innovation.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=900&q=80",
    link: "/collections/atelier",
  },
];

export default function CollectionsPage() {
  const heroRef = useRef(null);
  const listRef = useRef(null);

  useGSAP(() => {
    const split = SplitType.create(".col-hero-title", { types: "chars" });

    const tl = gsap.timeline();
    tl.from(".col-hero-sub", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" })
      .from(split.chars, { yPercent: 100, opacity: 0, stagger: 0.02, duration: 0.8, ease: "power3.out" }, "-=0.3")
      .from(".col-hero-desc", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.3");
  }, { scope: heroRef });

  useGSAP(() => {
    const items = gsap.utils.toArray(".col-item");

    items.forEach((item, i) => {
      gsap.from(item, {
        y: 80,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });

      const img = item.querySelector(".col-img");
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.15 },
          {
            scale: 1,
            duration: 1.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    });
  }, { scope: listRef });

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Navbar />

      <section ref={heroRef} className="relative h-[60vh] w-full lg:h-[70vh]">
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="col-hero-sub mb-4 block text-[10px] uppercase tracking-[0.35em] text-white/40">
            Discover
          </span>
          <h1 className="col-hero-title text-5xl font-light tracking-[0.12em] text-white sm:text-6xl lg:text-7xl">
            Collections
          </h1>
          <p className="col-hero-desc mt-6 max-w-xl text-sm leading-relaxed text-white/50 lg:text-base">
            Each collection tells a story, crafted with intention and designed to endure beyond trends.
          </p>
        </div>
      </section>

      <section ref={listRef} className="px-6 py-12 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-7xl space-y-20 lg:space-y-32">
          {collections.map((col, i) => (
            <Link
              key={col.id}
              href={col.link}
              className="col-item group block"
            >
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
                <div className={`relative h-[50vh] overflow-hidden lg:h-[65vh] ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                  <Image
                    src={col.image}
                    alt={col.title}
                    fill
                    className="col-img object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:opacity-0" />
                </div>
                <div className={`flex flex-col justify-center ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <span className="mb-3 block text-[10px] uppercase tracking-[0.35em] text-white/30">
                    {col.subtitle}
                  </span>
                  <h2 className="text-3xl font-light tracking-[0.1em] text-white transition-colors duration-500 group-hover:text-white/70 sm:text-4xl lg:text-5xl">
                    {col.title}
                  </h2>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50 lg:text-base">
                    {col.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/40 transition-colors duration-300 group-hover:text-white">
                    View Collection
                    <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

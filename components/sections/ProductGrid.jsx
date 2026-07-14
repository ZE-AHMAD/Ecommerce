"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import ProductCard from "@/components/ui/ProductCard";

gsap.registerPlugin(ScrollTrigger);

const ProductGrid = ({ title, subtitle, products }) => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray(".product-card");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(".grid-subtitle", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
    })
      .from(
        ".grid-title",
        { y: 40, opacity: 0, duration: 0.8, ease: "power3.out" },
        "-=0.3"
      )
      .from(
        cards,
        { y: 60, opacity: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" },
        "-=0.4"
      );

    cards.forEach((card) => {
      const img = card.querySelector(".product-img");
      if (!img) return;

      gsap.fromTo(
        img,
        { scale: 1.2 },
        {
          scale: 1,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        }
      );
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative w-full px-6 py-20 sm:px-10 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 lg:mb-16">
          <span className="grid-subtitle block mb-3 text-[10px] uppercase tracking-[0.35em] text-white/40">
            {subtitle}
          </span>
          <h2 className="grid-title text-3xl font-light tracking-[0.1em] text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;

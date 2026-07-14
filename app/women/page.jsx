"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/sections/PageHero";
import ProductGrid from "@/components/sections/ProductGrid";
import { getProductsByGender } from "@/data/products";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const womenProducts = getProductsByGender("women");

const categories = [
  { name: "Dresses", image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&q=80" },
  { name: "Outerwear", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=400&q=80" },
  { name: "Knitwear", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80" },
  { name: "Accessories", image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80" },
];

export default function WomenPage() {
  const catRef = useRef(null);

  useGSAP(() => {
    const cats = gsap.utils.toArray(".cat-card");

    gsap.from(cats, {
      y: 50,
      opacity: 0,
      stagger: 0.12,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: catRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });
  }, { scope: catRef });

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Navbar />
      <PageHero
        title="Women"
        subtitle="The Collection"
        description="Elegant silhouettes and timeless grace. Discover pieces that celebrate feminine sophistication."
        image="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=1200&q=80"
      />

      <section ref={catRef} className="px-6 py-16 lg:px-16 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <span className="block mb-3 text-[10px] uppercase tracking-[0.35em] text-white/40">
            Browse by Category
          </span>
          <h2 className="mb-10 text-3xl font-light tracking-[0.1em] text-white lg:text-4xl">
            Categories
          </h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {categories.map((cat, i) => (
              <Link
                key={i}
                href={`/women/${cat.name.toLowerCase()}`}
                className="cat-card group relative h-[30vh] overflow-hidden lg:h-[35vh]"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-black/30 transition-opacity duration-500 group-hover:bg-black/20" />
                <span className="absolute bottom-4 left-4 text-xs uppercase tracking-[0.25em] text-white lg:bottom-6 lg:left-6">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProductGrid
        title="Timeless Pieces"
        subtitle="Curated Selection"
        products={womenProducts}
      />

      <Footer />
    </div>
  );
}

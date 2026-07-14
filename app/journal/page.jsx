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

const featuredPost = {
  id: 1,
  title: "The Art of Quiet Luxury",
  excerpt: "In a world saturated with noise, true elegance speaks in whispers. We explore the philosophy behind our latest collection.",
  category: "Editorial",
  date: "June 2026",
  image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=80",
  link: "/journal/quiet-luxury",
};

const posts = [
  {
    id: 2,
    title: "Behind the Fabric: Italian Wool Mills",
    excerpt: "A journey through the heritage mills of Biella, where centuries of craftsmanship meet modern innovation.",
    category: "Craftsmanship",
    date: "May 2026",
    image: "https://images.unsplash.com/photo-1558171813-4c088753af8f?w=600&q=80",
    link: "/journal/italian-wool",
  },
  {
    id: 3,
    title: "Spring Color Palette 2026",
    excerpt: "Muted earth tones and soft neutrals define the season, creating a wardrobe of effortless cohesion.",
    category: "Style Guide",
    date: "April 2026",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    link: "/journal/spring-colors",
  },
  {
    id: 4,
    title: "The Perfect Overcoat: A Guide",
    excerpt: "From fabric selection to silhouette, discover what makes an overcoat truly timeless.",
    category: "Style Guide",
    date: "March 2026",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&q=80",
    link: "/journal/overcoat-guide",
  },
  {
    id: 5,
    title: "Atelier Visit: Florence",
    excerpt: "Inside the workshops where our leather goods come to life, shaped by hands that have mastered generations of technique.",
    category: "Behind the Scenes",
    date: "February 2026",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
    link: "/journal/florence-atelier",
  },
  {
    id: 6,
    title: "Capsule Wardrobe Essentials",
    excerpt: "Building a refined wardrobe starts with twelve essential pieces that work in harmony.",
    category: "Style Guide",
    date: "January 2026",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=600&q=80",
    link: "/journal/capsule-essentials",
  },
];

export default function JournalPage() {
  const heroRef = useRef(null);
  const featuredRef = useRef(null);
  const gridRef = useRef(null);

  useGSAP(() => {
    const split = SplitType.create(".journal-hero-title", { types: "chars" });

    const tl = gsap.timeline();
    tl.from(".journal-hero-sub", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" })
      .from(split.chars, { yPercent: 100, opacity: 0, stagger: 0.02, duration: 0.8, ease: "power3.out" }, "-=0.3")
      .from(".journal-hero-desc", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.3");
  }, { scope: heroRef });

  useGSAP(() => {
    gsap.from(".featured-card", {
      y: 60,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: featuredRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse",
      },
    });

    const img = featuredRef.current?.querySelector(".featured-img");
    if (img) {
      gsap.fromTo(
        img,
        { scale: 1.15 },
        {
          scale: 1,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: {
            trigger: featuredRef.current,
            start: "top 75%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, { scope: featuredRef });

  useGSAP(() => {
    const cards = gsap.utils.toArray(".post-card");

    gsap.from(cards, {
      y: 50,
      opacity: 0,
      stagger: 0.1,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: gridRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  }, { scope: gridRef });

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Navbar />

      <section ref={heroRef} className="relative h-[50vh] w-full lg:h-[60vh]">
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
          <span className="journal-hero-sub mb-4 block text-[10px] uppercase tracking-[0.35em] text-white/40">
            Stories & Insights
          </span>
          <h1 className="journal-hero-title text-5xl font-light tracking-[0.12em] text-white sm:text-6xl lg:text-7xl">
            Journal
          </h1>
          <p className="journal-hero-desc mt-6 max-w-xl text-sm leading-relaxed text-white/50 lg:text-base">
            Exploring the intersection of craft, culture, and style.
          </p>
        </div>
      </section>

      <section ref={featuredRef} className="px-6 pb-16 lg:px-16 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <Link href={featuredPost.link} className="featured-card group block">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
              <div className="relative h-[50vh] overflow-hidden lg:h-[60vh]">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  className="featured-img object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:opacity-0" />
              </div>
              <div className="flex flex-col justify-center">
                <span className="mb-3 block text-[10px] uppercase tracking-[0.35em] text-white/30">
                  {featuredPost.category} · {featuredPost.date}
                </span>
                <h2 className="text-3xl font-light tracking-[0.1em] text-white transition-colors duration-500 group-hover:text-white/70 sm:text-4xl lg:text-5xl">
                  {featuredPost.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50 lg:text-base">
                  {featuredPost.excerpt}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-white/40 transition-colors duration-300 group-hover:text-white">
                  Read Article
                  <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section ref={gridRef} className="px-6 py-12 lg:px-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <span className="block mb-3 text-[10px] uppercase tracking-[0.35em] text-white/40">
            Recent
          </span>
          <h2 className="mb-10 text-3xl font-light tracking-[0.1em] text-white lg:text-4xl">
            Latest Articles
          </h2>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={post.link}
                className="post-card group"
              >
                <div className="relative mb-4 h-[35vh] overflow-hidden lg:h-[40vh]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:opacity-0" />
                </div>
                <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30">
                  {post.category} · {post.date}
                </span>
                <h3 className="mt-2 text-lg font-light tracking-[0.1em] text-white transition-colors duration-500 group-hover:text-white/70">
                  {post.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">
                  {post.excerpt}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

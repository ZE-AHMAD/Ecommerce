"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger);

const looks = [
  {
    title: "Tailoring",
    image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=400&q=80",
  },
  {
    title: "Evening",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400&q=80",
  },
  {
    title: "Accessories",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&q=80",
  },
  {
    title: "Knitwear",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&q=80",
  },
  {
    title: "Outerwear",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
  },
];

const EditorialCampaign = () => {
  const sectionRef = useRef(null);
  const quoteRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        toggleActions: "play none none reverse",
      },
    });

    tl.from(".ec-eyebrow", { y: 20, opacity: 0, duration: 0.6, ease: "power3.out" })
      .from(".ec-heading", { y: 50, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.3")
      .from(".ec-image", { scale: 1.15, opacity: 0, duration: 1.2, ease: "power3.out" }, "-=0.5")
      .fromTo(
        quoteRef.current,
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.6"
      )
      .from(".ec-credit", { y: 15, opacity: 0, duration: 0.5, ease: "power3.out" }, "-=0.3")
      .from(".ec-look", {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: "power3.out",
      }, "-=0.2");
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative bg-[#0a0a0a] px-6 py-20 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-4">
          <span className="ec-eyebrow block text-[10px] uppercase tracking-[0.35em] text-white/40">
            Editorial Campaign
          </span>
          <h2 className="ec-heading mt-3 text-4xl font-light tracking-[0.06em] text-white md:text-5xl lg:text-6xl">
            The New Silhouette
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-5 lg:gap-12">
          <div className="relative h-[50vh] overflow-hidden lg:col-span-3 lg:h-[70vh]">
            <Image
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=900&q=80"
              alt="Campaign editorial"
              fill
              className="ec-image object-cover"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="absolute inset-0 bg-black/10" />
          </div>

          <div className="flex items-center lg:col-span-2">
            <div>
              <blockquote ref={quoteRef} className="text-2xl font-light leading-[1.4] tracking-[0.02em] text-white md:text-3xl lg:text-4xl">
                &ldquo;Elegance is not about being noticed, it&rsquo;s about being remembered.&rdquo;
              </blockquote>
              <p className="ec-credit mt-4 text-xs uppercase tracking-[0.3em] text-white/40">
                — Creative Direction, AW 2026
              </p>
              <button className="ec-credit group mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-white/60 transition-colors duration-300 hover:text-white">
                <span>View Campaign</span>
                <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-10">
          <span className="block text-[10px] uppercase tracking-[0.35em] text-white/30">
            Campaign Highlights
          </span>
          <div className="mt-6 flex gap-4 overflow-x-auto pb-4 md:gap-6">
            {looks.map((look, i) => (
              <div key={i} className="ec-look group w-[180px] flex-shrink-0 md:w-[220px]">
                <div className="relative h-[240px] w-full overflow-hidden md:h-[280px]">
                  <Image
                    src={look.image}
                    alt={look.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="220px"
                  />
                  <div className="absolute inset-0 bg-black/20 transition-opacity duration-500 group-hover:opacity-0" />
                </div>
                <span className="mt-3 block text-xs uppercase tracking-[0.3em] text-white/50">
                  {look.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EditorialCampaign;

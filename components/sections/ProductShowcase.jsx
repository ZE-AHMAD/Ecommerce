"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";

gsap.registerPlugin(ScrollTrigger);

const showcaseProducts = products.slice(0, 6);

const ProductShowcase = () => {
    const sectionRef = useRef(null)

    useGSAP(() => {
        const cards = gsap.utils.toArray(".fc-card");

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
                toggleActions: "play none none reverse",
            },
        });

        tl.from(".fc-sub", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
        })
            .from(
                ".fc-heading",
                {
                    y: 60,
                    opacity: 0,
                    duration: 1,
                    ease: "power3.out",
                },
                "-=0.4"
            )
            .from(
                cards,
                {
                    y: 100,
                    opacity: 0,
                    scale: 0.9,
                    duration: 1.2,
                    stagger: 0.2,
                    ease: "power3.out",
                },
                "-=0.6"
            );

        cards.forEach((card) => {
            const img = card.querySelector(".fc-image");
            if (!img) return;

            gsap.fromTo(
                img,
                { scale: 1.4 },
                {
                    scale: 1,
                    duration: 1.6,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 75%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        });
    }, { scope: sectionRef });

    return (
        <section ref={sectionRef} className="relative min-h-screen w-full px-6 py-24 sm:px-10 lg:px-20 lg:py-32 ">
            <div className="mx-auto max-w-7xl flex items-center justify-center">
                <div className="mb-16 lg:mb-24">
                    <span className="fc-sub block mb-4 text-center text-[10px] uppercase tracking-[0.35em] text-white/40">Your Next Choice</span>
                    <h2 className="fc-heading text-4xl sm:text-5xl lg:text-6xl font-light text-center uppercase tracking-[0.12em]">Product Showcase</h2>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-10 md:gap-6 lg:gap-8">
                {
                    showcaseProducts.map((item, i) => (
                        <Link
                            key={i}
                            href={`/product/${item.id}`}
                            className="fc-card group block relative cursor-pointer"
                        >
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
                                    {item.category}
                                </span>
                                <h3 className="text-2xl font-light tracking-[0.15em] text-white transition-colors duration-500 group-hover:text-white/60">
                                    {item.title}
                                </h3>
                                <p className="max-w-xs text-sm leading-relaxed text-white/50">
                                    ${item.price.toLocaleString()}
                                </p>
                            </div>
                        </Link>
                    ))
                }
            </div>
        </section>
    );
};

export default ProductShowcase;

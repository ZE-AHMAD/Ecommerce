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
        title: "Wool Overcoat",
        category: "Outerwear",
        price: "$2,450",
        image: "https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&q=80",
    },
    {
        id: 2,
        title: "Silk Evening Gown",
        category: "Dresses",
        price: "$3,800",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&q=80",
    },
    {
        id: 3,
        title: "Tailored Trousers",
        category: "Bottoms",
        price: "$980",
        image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&q=80",
    },
    {
        id: 4,
        title: "Cashmere Sweater",
        category: "Knitwear",
        price: "$1,650",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80",
    },
    {
        id: 5,
        title: "Leather Tote",
        category: "Accessories",
        price: "$2,200",
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80",
    },
    {
        id: 6,
        title: "Structured Blazer",
        category: "Suits",
        price: "$2,980",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
    },
];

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
                    products.map((item, i) => {
                        return <div
                            key={i}
                            className="fc-card group relative cursor-pointer"
                        >
                            <div className="relative mb-6 h-[55vh] w-full overflow-hidden md:h-[65vh]">
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    className="fc-image object-cover transition-transform duration-700 group-hover:scale-110"
                                    style={{ objectPosition: item.objectPosition }}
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
                                    {item.price}
                                </p>
                            </div>
                        </div>

                    })
                }
            </div>
        </section>
    );
};

export default ProductShowcase;

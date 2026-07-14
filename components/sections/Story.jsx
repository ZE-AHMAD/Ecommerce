"use client"
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useRef } from 'react'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const Story = () => {
    const sectionRef = useRef(null)
    const imageWrapRef = useRef(null)

    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 70%",
                toggleActions: "play none none reverse",
            },
        });

        tl.from(".story-eyebrow", { y: 20, opacity: 0, duration: 0.1, ease: "power3.out" })
          .from(".story-heading", { y: 50, opacity: 0, duration: 0.2, ease: "power3.out" }, "-=0.3")
          .from(".story-divider", { scaleX: 0, duration: 0.3, ease: "power3.out", transformOrigin: "left center" }, "-=0.4")
          .from(".story-body", { y: 30, opacity: 0, duration: 0.4, ease: "power3.out" }, "-=0.4")
          .from(".story-stat", { y: 20, opacity: 0, stagger: 0.5, duration: 0.5, ease: "power3.out" }, "-=0.3")
          .from(imageWrapRef.current, {
              scale: 1.2,
              opacity: 0,
              duration: 0.7,
              ease: "power3.out"
          }, "-=0.3");
    }, { scope: sectionRef })

    return (
        <section ref={sectionRef} className="relative min-h-screen w-full overflow-hidden">
            <div className="mx-auto flex min-h-screen flex-col lg:flex-row">
                <div className="flex w-full items-center px-6 py-20 lg:w-1/2 lg:px-16 lg:py-0">
                    <div className="max-w-xl">
                        <span className="story-eyebrow block text-[10px] uppercase tracking-[0.35em] text-white/40">
                            Our Story
                        </span>
                        <h2 className="story-heading mt-6 text-5xl font-light tracking-[0.04em] text-white md:text-6xl lg:text-7xl">
                            Crafted Beyond<br />Fashion
                        </h2>
                        <div className="story-divider mt-8 h-px w-16 bg-white/20" />
                        <p className="story-body mt-8 text-base leading-[1.8] text-white/60 md:text-lg">
                            Founded in the pursuit of defining elegance through simplicity, we believe true style
                            transcends the ephemeral. Every piece is a conversation between heritage and the
                            contemporary—cut, draped, and finished with an obsession for detail that refuses to be rushed.
                        </p>
                        <div className="mt-10 flex gap-12">
                            <div className="story-stat">
                                <span className="block text-3xl font-light text-white">2012</span>
                                <span className="mt-1 block text-[10px] uppercase tracking-[0.3em] text-white/40">Founded</span>
                            </div>
                            <div className="story-stat">
                                <span className="block text-3xl font-light text-white">28+</span>
                                <span className="mt-1 block text-[10px] uppercase tracking-[0.3em] text-white/40">Countries</span>
                            </div>
                            <div className="story-stat">
                                <span className="block text-3xl font-light text-white">6</span>
                                <span className="mt-1 block text-[10px] uppercase tracking-[0.3em] text-white/40">Ateliers</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div ref={imageWrapRef} className="relative h-[40vh] w-full overflow-hidden lg:h-auto lg:w-1/2">
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent lg:bg-gradient-to-r lg:from-black/40 lg:via-transparent lg:to-transparent" />
                    <Image
                        src="/hero.jpg"
                        alt="Our atelier"
                        fill
                        className="object-cover lg:pr-24"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                </div>
            </div>
        </section>
    )
}

export default Story

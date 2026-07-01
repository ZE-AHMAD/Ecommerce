"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const collections = [
  { id: 1, title: "Noir", subtitle: "AW 2026", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&q=80" },
  { id: 2, title: "Crimson", subtitle: "SS 2026", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&q=80" },
  { id: 3, title: "Opaline", subtitle: "Resort 2026", image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&q=80" },
  { id: 4, title: "Sable", subtitle: "Pre-Fall 2026", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80" },
  { id: 5, title: "Ivory", subtitle: "SS 2026", image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?w=500&q=80" },
  { id: 6, title: "Azure", subtitle: "Summer 2026", image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=500&q=80" },
  { id: 7, title: "Vermilion", subtitle: "AW 2026", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80" },
  { id: 8, title: "Poudre", subtitle: "Resort 2026", image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&q=80" },
  { id: 9, title: "Obsidian", subtitle: "Pre-Fall 2026", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&q=80" },
  { id: 10, title: "Champagne", subtitle: "SS 2026", image: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=500&q=80" },
];

const CARD_W = 260;
const CARD_H = 380;
const RADIUS = 600;

const CollectionSection = () => {
  const sectionRef = useRef(null);
  const cylinderRef = useRef(null);
  const glowRef = useRef(null);

  useGSAP(() => {
    const cylinder = cylinderRef.current;
    if (!cylinder) return;
    const cards = cylinder.children;
    if (!cards.length) return;

    const count = cards.length;
    const state = { angle: 0 };

    for (let i = 0; i < cards.length; i++) {
      const a = (i / count) * 360;
      cards[i].style.transform = `rotateY(${a}deg) translateZ(${RADIUS}px)`;
    }

    cylinder.style.transform = `rotateY(0deg)`;

    const setOpacity = () => {
      const total = state.angle;
      cylinder.style.transform = `rotateY(${total}deg)`;

      for (let i = 0; i < cards.length; i++) {
        const cardAngle = (i / count) * 360 + total;
        const frontness = Math.cos((((cardAngle % 360) + 360) % 360) * Math.PI / 180);
        cards[i].style.opacity = gsap.utils.clamp(0.12, 1, (frontness + 1) / 2 + 0.12);
      }
    };

    gsap.ticker.add(setOpacity);

    const idleTween = gsap.to(state, {
      angle: "+=360",
      duration: 24,
      ease: "none",
      repeat: -1,
    });

    gsap.from(cylinder, {
      scale: 0.8,
      opacity: 0,
      duration: 1.5,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    gsap.from(glowRef.current, {
      scale: 0.4,
      opacity: 0,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });

    const pinST = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "+=4000",
      pin: true,
      pinSpacing: true,
      anticipatePin: 1,
      onEnter: () => gsap.to(idleTween, { timeScale: 0, duration: 1.5, ease: "power2.out", overwrite: true }),
      onLeave: () => gsap.to(idleTween, { timeScale: 1, duration: 1.5, ease: "power2.out", overwrite: true }),
      onEnterBack: () => gsap.to(idleTween, { timeScale: 0, duration: 1.5, ease: "power2.out", overwrite: true }),
      onLeaveBack: () => gsap.to(idleTween, { timeScale: 1, duration: 1.5, ease: "power2.out", overwrite: true }),
    });

    gsap.to(state, {
      angle: "+=720",
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "+=4000",
        scrub: 2,
      },
    });

    return () => {
      gsap.ticker.remove(setOpacity);
      idleTween.kill();
      pinST.kill();
    };
  });

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full bg-black overflow-hidden"
    >
      <div
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"
      >
        <div
          ref={glowRef}
          className="rounded-full"
          style={{
            width: "900px",
            height: "900px",
            background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 60%)",
            filter: "blur(90px)",
          }}
        />
      </div>

      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          perspective: "2200px",
          perspectiveOrigin: "50% 45%",
        }}
      >
        <div
          ref={cylinderRef}
          style={{
            transformStyle: "preserve-3d",
            width: "0px",
            height: "0px",
            position: "relative",
            willChange: "transform",
          }}
        >
          {collections.map((item) => (
            <div
              key={item.id}
              className="collection-card"
              style={{
                position: "absolute",
                width: `${CARD_W}px`,
                height: `${CARD_H}px`,
                left: `${-CARD_W / 2}px`,
                top: `${-CARD_H / 2}px`,
                borderRadius: "3px",
                overflow: "hidden",
                backfaceVisibility: "hidden",
                willChange: "transform, opacity",
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.05) 50%, transparent 100%)",
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "22px",
                }}
              >
                <div
                  style={{
                    fontSize: "9px",
                    textTransform: "uppercase",
                    letterSpacing: "0.3em",
                    color: "rgba(255,255,255,0.45)",
                    marginBottom: "5px",
                  }}
                >
                  {item.subtitle}
                </div>
                <div
                  style={{
                    fontSize: "18px",
                    fontWeight: 300,
                    letterSpacing: "0.12em",
                    color: "white",
                  }}
                >
                  {item.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionSection;

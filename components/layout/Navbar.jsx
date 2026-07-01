"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const links = [
  { id: 1, name: "MEN", href: "/men" },
  { id: 2, name: "WOMEN", href: "/women" },
  { id: 3, name: "COLLECTIONS", href: "/collections" },
  { id: 4, name: "JOURNAL", href: "/journal" },
];

const Navbar = () => {
  const animScope = useRef(null);
  const overlayRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const tl = useRef(null);

  // Desktop: staggered entrance
  useGSAP(() => {
    gsap.from(".text-reveal", {
      y: -80,
      opacity: 0,
      duration: 0.6,
      stagger: {each:0.01,from:"random"},
      ease: "power.out",
    });
  }, { scope: animScope });

  // Mobile menu: slide up from bottom
  useGSAP(() => {
    const overlay = overlayRef.current;
    if (!overlay) return;
    gsap.set(overlay, { y: "100%", autoAlpha: 0 });
  }, { scope: overlayRef });

  useGSAP(() => {
    const overlay = overlayRef.current;

    if (isMenuOpen) {
      if (!overlay) return;

      tl.current?.kill();

      const links = overlay.querySelectorAll(".menu-link");
      const info = overlay.querySelectorAll(".info-fade");
      gsap.set(overlay, { y: "100%", autoAlpha: 1 });
      gsap.set(links, { y: 30, opacity: 0 });
      gsap.set(info, { y: 15, opacity: 0 });

      tl.current = gsap
        .timeline({ defaults: { ease: "power4.inOut" } })
        .to(overlay, { y: "0%", duration: 0.6 })
        .to(links, { y: 0, opacity: 1, stagger: 0.06, duration: 0.5, ease: "power2.out" }, "-=0.3")
        .to(info, { y: 0, opacity: 1, stagger: 0.06, duration: 0.4, ease: "power2.out" }, "-=0.15");
    } else if (tl.current) {
      tl.current.reverse();
    }
  }, { dependencies: [isMenuOpen], scope: overlayRef });

  return (
    <header ref={animScope} className="fixed inset-0 z-[1000] w-full text-[#f3f0ea]">
      <nav
      className="hidden lg:grid grid-cols-3 items-center px-6 py-5">
        <div className="links flex items-center gap-3">
          {links.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="text-reveal text-sm tracking-[0.15em] transition-opacity duration-300 hover:opacity-60"
            >
              {link.name}
            </Link>
          ))}
        </div>
        <div className="text-reveal text-center text-sm tracking-[0.25em]">MAISON.NOIR</div>
        <div className="text-reveal flex items-center justify-end gap-3">
          <button className="text-sm tracking-[0.15em] transition-opacity duration-300 hover:opacity-60">
            Search
          </button>
          <button className="text-sm tracking-[0.15em] transition-opacity duration-300 hover:opacity-60">
            Account
          </button>
        </div>
      </nav>

      <nav className="relative z-10 flex items-center justify-between px-5 py-4 lg:hidden">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-reveal cursor-pointer tracking-[0.15em]"
        >
          MENU
        </button>

        <div className="text-reveal text-sm tracking-[0.2em]">MAISON.NOIR</div>
        <button className="text-reveal cursor-pointer"><Search size={18} /></button>

        <div
          ref={overlayRef}
          className="fixed inset-0 z-50 h-screen w-screen bg-black text-white"
        >
          <div className="flex flex-col px-10 pt-20">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 cursor-pointer text-xs font-light text-white/40 tracking-[0.15em] uppercase"
            >
              Close
            </button>

            {links.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="menu-link text-5xl sm:text-6xl font-light leading-[1.15] tracking-[0.09em]"
              >
                {link.name}
              </Link>
            ))}

            <div className="menu-link mt-12 border-t border-white/10 pt-6">
              <button className="text-2xl font-light tracking-[0.15em]">
                Account
              </button>
            </div>

            <div className="mt-10 space-y-8">
              <div className="info-fade border-t border-white/10 pt-6">
                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-white/40">
                  Contact
                </p>
                <a href="tel:+92330965094" className="text-lg font-light tracking-[0.15em]">
                  +92 330 965 094
                </a>
              </div>
              <div className="info-fade border-t border-white/10 pt-6">
                <p className="mb-2 text-[10px] uppercase tracking-[0.15em] text-white/40">
                  Email
                </p>
                <a href="mailto:example@gmail.com" className="text-lg font-light tracking-[0.09]">
                  example@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

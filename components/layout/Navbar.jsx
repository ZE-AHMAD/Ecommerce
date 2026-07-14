"use client";

import React, { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { Search, ShoppingBag } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useCart } from "@/context/CartContext";
import { products } from "@/data/products";
import Image from "next/image";

const navLinks = [
  { id: 1, name: "MEN", href: "/men" },
  { id: 2, name: "WOMEN", href: "/women" },
  { id: 3, name: "COLLECTIONS", href: "/collections" },
  { id: 4, name: "JOURNAL", href: "/journal" },
];

const Navbar = () => {
  const animScope = useRef(null);
  const menuOverlayRef = useRef(null);
  const searchOverlayRef = useRef(null);
  const searchInputRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const menuTl = useRef(null);
  const searchTl = useRef(null);
  const { totalItems } = useCart();

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.gender.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  useGSAP(() => {
    gsap.from(".text-reveal", {
      y: -80,
      opacity: 0,
      duration: 0.6,
      stagger: { each: 0.01, from: "random" },
      ease: "power.out",
    });
  }, { scope: animScope });

  useGSAP(() => {
    const overlay = menuOverlayRef.current;
    if (!overlay) return;
    gsap.set(overlay, { y: "100%", autoAlpha: 0 });
  }, []);

  useGSAP(() => {
    const overlay = searchOverlayRef.current;
    if (!overlay) return;
    gsap.set(overlay, { y: "-100%", autoAlpha: 0 });
  }, []);

  useGSAP(() => {
    const overlay = menuOverlayRef.current;
    if (!overlay) return;

    if (isMenuOpen) {
      menuTl.current?.kill();
      const links = overlay.querySelectorAll(".menu-link");
      const info = overlay.querySelectorAll(".info-fade");
      gsap.set(overlay, { y: "100%", autoAlpha: 1 });
      gsap.set(links, { y: 30, opacity: 0 });
      gsap.set(info, { y: 15, opacity: 0 });

      menuTl.current = gsap
        .timeline({ defaults: { ease: "power4.inOut" } })
        .to(overlay, { y: "0%", duration: 0.6 })
        .to(links, { y: 0, opacity: 1, stagger: 0.06, duration: 0.5, ease: "power2.out" }, "-=0.3")
        .to(info, { y: 0, opacity: 1, stagger: 0.06, duration: 0.4, ease: "power2.out" }, "-=0.15");
    } else if (menuTl.current) {
      menuTl.current.reverse();
    }
  }, { dependencies: [isMenuOpen] });

  useGSAP(() => {
    const overlay = searchOverlayRef.current;
    if (!overlay) return;

    if (isSearchOpen) {
      searchTl.current?.kill();
      gsap.set(overlay, { y: "-100%", autoAlpha: 1 });

      searchTl.current = gsap.timeline({ defaults: { ease: "power4.inOut" } })
        .to(overlay, { y: "0%", duration: 0.5 })
        .from(".search-input", { y: -20, opacity: 0, duration: 0.3, ease: "power2.out" }, "-=0.2");

      setTimeout(() => searchInputRef.current?.focus(), 300);
    } else if (searchTl.current) {
      searchTl.current.reverse();
      setSearchQuery("");
    }
  }, { dependencies: [isSearchOpen] });

  const openSearch = () => setIsSearchOpen(true);
  const closeSearch = () => setIsSearchOpen(false);

  return (
    <header ref={animScope} className="fixed inset-x-0 top-0 z-[1000] w-full text-[#f3f0ea]">
      <nav className="hidden lg:grid grid-cols-3 items-center px-6 py-5">
        <div className="links flex items-center gap-3">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="text-reveal text-sm tracking-[0.15em] transition-opacity duration-300 hover:opacity-60"
            >
              {link.name}
            </Link>
          ))}
        </div>
        <Link href="/" className="text-reveal text-center text-sm tracking-[0.25em]">MAISON.NOIR</Link>
        <div className="text-reveal flex items-center justify-end gap-4">
          <button
            onClick={openSearch}
            className="text-sm tracking-[0.15em] transition-opacity duration-300 hover:opacity-60"
          >
            Search
          </button>
          <button className="text-sm tracking-[0.15em] transition-opacity duration-300 hover:opacity-60">
            Account
          </button>
          <Link href="/cart" className="relative text-sm tracking-[0.15em] transition-opacity duration-300 hover:opacity-60">
            Cart
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 flex h-4 w-4 items-center justify-center rounded-full bg-white text-[8px] font-medium text-black">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>

      <nav className="relative z-10 flex items-center justify-between px-5 py-4 lg:hidden">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="text-reveal cursor-pointer tracking-[0.15em]"
        >
          MENU
        </button>

        <Link href="/" className="text-reveal text-sm tracking-[0.2em]">MAISON.NOIR</Link>
        <div className="flex items-center gap-3">
          <button onClick={openSearch} className="text-reveal cursor-pointer"><Search size={18} /></button>
          <Link href="/cart" className="text-reveal relative cursor-pointer">
            <ShoppingBag size={18} />
            {totalItems > 0 && (
              <span className="absolute -top-1.5 -right-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white text-[7px] font-medium text-black">
                {totalItems}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile menu overlay */}
        <div
          ref={menuOverlayRef}
          className="fixed inset-0 z-50 h-screen w-screen bg-black text-white"
        >
          <div className="flex flex-col px-10 pt-20">
            <button
              onClick={() => setIsMenuOpen(false)}
              className="absolute top-6 right-6 cursor-pointer text-xs font-light text-white/40 tracking-[0.15em] uppercase"
            >
              Close
            </button>

            {navLinks.map((link) => (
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
            <div className="menu-link mt-6 border-t border-white/10 pt-6">
              <Link
                href="/cart"
                onClick={() => setIsMenuOpen(false)}
                className="flex items-center gap-2 text-2xl font-light tracking-[0.15em]"
              >
                Cart
                {totalItems > 0 && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs text-black">
                    {totalItems}
                  </span>
                )}
              </Link>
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

      {/* Search overlay */}
      <div
        ref={searchOverlayRef}
        className="fixed inset-0 z-[999] h-screen w-screen bg-[#0a0a0a]/98 backdrop-blur-sm text-white"
      >
        <div className="mx-auto h-full max-w-3xl overflow-y-auto px-6 pt-20 pb-20 lg:px-6">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.35em] text-white/30">
              Search
            </span>
            <button
              onClick={closeSearch}
              className="cursor-pointer text-xs font-light text-white/40 tracking-[0.15em] uppercase transition-colors hover:text-white"
            >
              Close
            </button>
          </div>

          <div className="search-input mt-8 flex items-center border-b border-white/15 pb-4">
            <Search size={18} className="mr-4 text-white/30" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products, categories..."
              className="w-full bg-transparent text-lg font-light tracking-[0.05em] text-white outline-none placeholder:text-white/20"
            />
          </div>

          {searchQuery.trim() && (
            <div className="mt-8">
              {searchResults.length > 0 ? (
                <>
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30 mb-6">
                    {searchResults.length} result{searchResults.length > 1 ? "s" : ""}
                  </span>
                  <div className="space-y-6">
                    {searchResults.map((product) => (
                      <Link
                        key={product.id}
                        href={`/product/${product.id}`}
                        onClick={closeSearch}
                        className="group flex gap-5 border-b border-white/5 pb-6"
                      >
                        <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden">
                          <Image
                            src={product.image}
                            alt={product.title}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                            sizes="80px"
                          />
                        </div>
                        <div className="flex flex-col justify-center">
                          <span className="text-[9px] uppercase tracking-[0.3em] text-white/30">
                            {product.category}
                          </span>
                          <h3 className="mt-0.5 text-sm font-light tracking-[0.1em] text-white transition-colors group-hover:text-white/60">
                            {product.title}
                          </h3>
                          <p className="mt-1 text-xs text-white/40">
                            ${product.price.toLocaleString()}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <p className="text-sm text-white/30">
                  No results found for &ldquo;{searchQuery}&rdquo;
                </p>
              )}
            </div>
          )}

          {!searchQuery.trim() && (
            <div className="mt-12">
              <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30 mb-6">
                Popular Searches
              </span>
              <div className="flex flex-wrap gap-3">
                {["Overcoat", "Silk Gown", "Blazer", "Cashmere", "Trousers"].map((term) => (
                  <button
                    key={term}
                    onClick={() => setSearchQuery(term)}
                    className="border border-white/10 px-4 py-2 text-xs tracking-[0.15em] text-white/40 transition-all duration-300 hover:border-white/30 hover:text-white"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

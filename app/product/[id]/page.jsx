"use client";

import { use, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getProductById } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Image from "next/image";
import Link from "next/link";

export default function ProductPage({ params }) {
  const { id } = use(params);
  const product = getProductById(id);
  const router = useRouter();
  const { addItem } = useCart();

  const [selectedSize, setSelectedSize] = useState(null);
  const [added, setAdded] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [sizeError, setSizeError] = useState(false);

  const pageRef = useRef(null);
  const toastRef = useRef(null);
  const overlayRef = useRef(null);

  useGSAP(() => {
    if (!product) return;

    const tl = gsap.timeline();
    tl.from(".pd-image", { x: -60, opacity: 0, duration: 0.8, ease: "power3.out" })
      .from(".pd-badge", { y: -15, opacity: 0, duration: 0.4, ease: "power3.out" }, "-=0.5")
      .from(".pd-category", { y: 15, opacity: 0, duration: 0.4, ease: "power3.out" }, "-=0.3")
      .from(".pd-title", { y: 30, opacity: 0, duration: 0.6, ease: "power3.out" }, "-=0.2")
      .from(".pd-price", { y: 20, opacity: 0, duration: 0.4, ease: "power3.out" }, "-=0.3")
      .from(".pd-divider", { scaleX: 0, duration: 0.4, ease: "power3.out", transformOrigin: "left" }, "-=0.2")
      .from(".pd-desc", { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" }, "-=0.2")
      .from(".pd-details", { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" }, "-=0.3");
  }, { scope: pageRef });

  useGSAP(() => {
    if (!toastRef.current) return;
    gsap.set(toastRef.current, { y: 40, opacity: 0, autoAlpha: 0 });
  }, []);

  useGSAP(() => {
    if (!overlayRef.current) return;
    const overlay = overlayRef.current;
    const imgs = overlay.querySelectorAll(".toast-check");

    if (added) {
      gsap.set(overlay, { autoAlpha: 1 });
      gsap.fromTo(overlay, { y: "100%" }, { y: "0%", duration: 0.5, ease: "power3.out" });
      gsap.from(imgs, { scale: 0, opacity: 0, stagger: 0.05, duration: 0.3, ease: "back.out(2)", delay: 0.3 });
    }
  }, [added]);

  if (!product) {
    return (
      <div className="bg-[#0a0a0a] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-white/50">Product not found.</p>
          <Link href="/" className="mt-4 inline-block text-xs uppercase tracking-[0.25em] text-white/40 hover:text-white">
            Return Home
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      gsap.fromTo(".pd-size-label", { x: -5 }, { x: 0, duration: 0.4, ease: "elastic.out(1,0.3)" });
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => {
      gsap.to(overlayRef.current, {
        y: "100%",
        duration: 0.4,
        ease: "power3.in",
        onComplete: () => setAdded(false),
      });
    }, 1800);
  };

  const handleBuyNow = () => {
    if (!selectedSize) {
      setSizeError(true);
      gsap.fromTo(".pd-size-label", { x: -5 }, { x: 0, duration: 0.4, ease: "elastic.out(1,0.3)" });
      setTimeout(() => setSizeError(false), 2000);
      return;
    }
    addItem(product, selectedSize);
    router.push("/cart");
  };

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Navbar />

      <section ref={pageRef} className="px-6 pt-28 pb-20 lg:px-16 lg:pt-32 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <Link href="/" className="text-[10px] uppercase tracking-[0.25em] text-white/30 transition-colors hover:text-white/60">
              Home
            </Link>
            <span className="mx-2 text-white/10">/</span>
            <Link
              href={`/${product.gender}`}
              className="text-[10px] uppercase tracking-[0.25em] text-white/30 transition-colors hover:text-white/60"
            >
              {product.gender}
            </Link>
            <span className="mx-2 text-white/10">/</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/50">
              {product.title}
            </span>
          </div>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="pd-image relative h-[60vh] w-full overflow-hidden lg:h-[80vh]">
              <Image
                src={product.gallery[activeImage]}
                alt={product.title}
                fill
                priority
                className="object-cover transition-opacity duration-500"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-black/5" />
            </div>

            <div className="flex flex-col">
              <span className="pd-badge mb-3 block w-fit border border-white/10 px-3 py-1 text-[9px] uppercase tracking-[0.3em] text-white/40">
                New Arrival
              </span>
              <span className="pd-category block text-[10px] uppercase tracking-[0.35em] text-white/30">
                {product.category}
              </span>
              <h1 className="pd-title mt-2 text-3xl font-light tracking-[0.1em] text-white sm:text-4xl lg:text-5xl">
                {product.title}
              </h1>
              <p className="pd-price mt-3 text-xl tracking-[0.05em] text-white">
                ${product.price.toLocaleString()}
              </p>
              <div className="pd-divider mt-6 h-px w-full bg-white/10" />
              <p className="pd-desc mt-6 text-sm leading-relaxed text-white/50 lg:text-base">
                {product.description}
              </p>

              <span className={`pd-size-label mt-8 block text-[10px] uppercase tracking-[0.3em] transition-colors duration-300 ${sizeError ? "text-red-400" : "text-white/30"}`}>
                {sizeError ? "Please select a size" : "Select Size"}
              </span>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
                    className={`pd-size-btn min-w-[3rem] border px-4 py-2.5 text-xs tracking-[0.15em] transition-all duration-300 ${
                      selectedSize === size
                        ? "border-white bg-white text-black"
                        : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

              <div className="pd-actions mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 border border-white bg-transparent py-4 text-xs uppercase tracking-[0.25em] text-white transition-all duration-500 hover:bg-white hover:text-black"
                >
                  Add to Bag
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 border border-white bg-white py-4 text-xs uppercase tracking-[0.25em] text-black transition-all duration-500 hover:bg-transparent hover:text-white"
                >
                  Buy Now
                </button>
              </div>

              <div className="pd-details mt-10 border-t border-white/10 pt-8">
                <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30">
                  Details
                </span>
                <ul className="mt-4 space-y-2">
                  {product.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-white/50">
                      <span className="mt-1 block h-1 w-1 flex-shrink-0 rounded-full bg-white/20" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              {product.gallery.length > 1 && (
                <div className="mt-8 border-t border-white/10 pt-6">
                  <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30 mb-3">
                    More Images
                  </span>
                  <div className="flex gap-3">
                    {product.gallery.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        className={`relative h-16 w-16 overflow-hidden border transition-all duration-300 ${
                          activeImage === i ? "border-white" : "border-white/10 opacity-50 hover:opacity-80"
                        }`}
                      >
                        <Image src={img} alt="" fill className="object-cover" sizes="64px" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Add to cart toast */}
      <div
        ref={toastRef}
        className={`fixed bottom-8 left-1/2 z-[2000] -translate-x-1/2 transition-all duration-500 ${
          added ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex items-center gap-3 rounded-none border border-white/10 bg-[#1a1a1a] px-6 py-4 shadow-2xl">
          <svg ref={overlayRef} className="toast-check h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
          <span className="text-sm tracking-[0.1em] text-white">
            Added to bag
          </span>
          <Link
            href="/cart"
            className="ml-4 border-l border-white/15 pl-4 text-[10px] uppercase tracking-[0.2em] text-white/50 transition-colors hover:text-white"
          >
            View Bag
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

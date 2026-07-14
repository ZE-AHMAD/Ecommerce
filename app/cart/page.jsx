"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useCart } from "@/context/CartContext";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const sectionRef = useRef(null);

  useGSAP(() => {
    if (items.length === 0) return;
    gsap.from(".cart-item", {
      x: -40,
      opacity: 0,
      stagger: 0.1,
      duration: 0.6,
      ease: "power3.out",
    });
    gsap.from(".cart-summary", {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
      delay: 0.3,
    });
  }, { scope: sectionRef });

  return (
    <div className="bg-[#0a0a0a] min-h-screen">
      <Navbar />

      <section ref={sectionRef} className="px-6 pt-28 pb-20 lg:px-16 lg:pt-32 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          <span className="block mb-3 text-[10px] uppercase tracking-[0.35em] text-white/40">
            Your Selection
          </span>
          <h1 className="mb-12 text-4xl font-light tracking-[0.1em] text-white sm:text-5xl lg:text-6xl">
            Shopping Bag
          </h1>

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24">
              <p className="text-sm text-white/40">Your bag is empty.</p>
              <Link
                href="/men"
                className="mt-6 border border-white/20 px-8 py-3 text-xs uppercase tracking-[0.25em] text-white transition-all duration-500 hover:bg-white hover:text-black"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-[1fr_380px] lg:gap-16">
              <div className="space-y-8">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="cart-item flex gap-6 border-b border-white/10 pb-8"
                  >
                    <Link href={`/product/${item.id}`} className="relative h-[30vh] w-[45%] flex-shrink-0 overflow-hidden sm:h-[35vh] sm:w-[40%]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 45vw, 40vw"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30">
                          {item.category}
                        </span>
                        <h3 className="mt-1 text-lg font-light tracking-[0.1em] text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-white/50">
                          Size: {item.size}
                        </p>
                        <p className="mt-1 text-sm text-white/50">
                          ${item.price.toLocaleString()}
                        </p>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-white/10">
                          <button
                            onClick={() => updateQty(item.id, item.size, -1)}
                            className="px-3 py-2 text-xs text-white/50 transition-colors hover:text-white"
                          >
                            −
                          </button>
                          <span className="min-w-[2rem] text-center text-xs tracking-[0.1em] text-white">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => updateQty(item.id, item.size, 1)}
                            className="px-3 py-2 text-xs text-white/50 transition-colors hover:text-white"
                          >
                            +
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id, item.size)}
                          className="text-[10px] uppercase tracking-[0.2em] text-white/30 transition-colors hover:text-white"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="cart-summary lg:sticky lg:top-28 lg:self-start">
                <h2 className="mb-6 text-lg font-light tracking-[0.1em] text-white">
                  Order Summary
                </h2>
                <div className="space-y-4 border-b border-white/10 pb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">Subtotal</span>
                    <span className="text-white">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-white/50">Shipping</span>
                    <span className="text-white/30">Complimentary</span>
                  </div>
                </div>
                <div className="flex justify-between py-6">
                  <span className="text-sm uppercase tracking-[0.15em] text-white">Total</span>
                  <span className="text-lg text-white">${subtotal.toLocaleString()}</span>
                </div>
                <button className="w-full border border-white bg-white py-4 text-xs uppercase tracking-[0.25em] text-black transition-all duration-500 hover:bg-transparent hover:text-white">
                  Proceed to Checkout
                </button>
                <Link
                  href="/men"
                  className="mt-4 block text-center text-[10px] uppercase tracking-[0.2em] text-white/30 transition-colors hover:text-white"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

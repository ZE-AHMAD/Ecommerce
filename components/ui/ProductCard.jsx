"use client";

import Image from "next/image";
import Link from "next/link";

const ProductCard = ({ product }) => {
  return (
    <Link href={`/product/${product.id}`} className="product-card group block relative cursor-pointer">
      <div className="relative mb-4 h-[50vh] w-full overflow-hidden md:h-[60vh]">
        <Image
          src={product.image}
          alt={product.title}
          fill
          className="product-img object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-black/10 transition-opacity duration-500 group-hover:opacity-0" />
      </div>
      <div className="space-y-1">
        <span className="block text-[10px] uppercase tracking-[0.3em] text-white/30">
          {product.category}
        </span>
        <h3 className="text-lg font-light tracking-[0.12em] text-white transition-colors duration-500 group-hover:text-white/60">
          {product.title}
        </h3>
        <p className="text-sm text-white/50">${product.price.toLocaleString()}</p>
      </div>
    </Link>
  );
};

export default ProductCard;

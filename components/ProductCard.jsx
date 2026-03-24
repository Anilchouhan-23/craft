'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import ImageWithFallback from '@/components/ImageWithFallback';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="group glass-card flex h-full flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-[0_25px_65px_rgba(84,58,46,0.18)]">
      <Link href={`/products/${product.id}`} className="relative overflow-hidden">
        <ImageWithFallback src={product.images[0]} alt={product.name} className="h-72 w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-80" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-stone-500">{product.category}</p>
            <Link href={`/products/${product.id}`} className="mt-3 block font-serif text-3xl leading-none text-cocoa transition hover:text-[#5b4034]">{product.name}</Link>
          </div>
          <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full border border-cocoa/10 text-cocoa transition hover:bg-sand" aria-label="Save to wishlist">♡</button>
        </div>
        <p className="mt-4 text-sm leading-7 text-stone-600">{product.shortDescription}</p>
        <div className="mt-5 flex items-center justify-between text-sm text-stone-500"><span>{product.artisan}</span><span>{product.material}</span></div>
        <div className="mt-auto pt-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-serif text-3xl text-cocoa">${product.price}</span>
            <span className="rounded-full bg-sand px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-cocoa">★ {product.rating}</span>
          </div>
          <button type="button" className="button-primary w-full" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

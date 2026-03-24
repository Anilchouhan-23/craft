'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import ImageWithFallback from '@/components/ImageWithFallback';
import { useCart } from '@/context/CartContext';
import { products } from '@/data/products';

export default function ProductDetailClient({ productId }) {
  const router = useRouter();
  const product = useMemo(() => products.find((item) => item.id === productId), [productId]);
  const [activeImage, setActiveImage] = useState(product?.images?.[0] || '');
  const { addToCart } = useCart();

  const relatedProducts = useMemo(() => products.filter((item) => item.id !== productId && item.category === product?.category).slice(0, 4), [product, productId]);

  if (!product) {
    return (
      <section className="container-shell py-16">
        <div className="premium-panel mx-auto max-w-2xl p-10 text-center">
          <h1 className="font-serif text-5xl text-cocoa">Product not found</h1>
          <p className="mt-4 text-stone-600">The piece you are looking for may no longer be available.</p>
          <Link href="/products" className="button-primary mt-6">Return to shop</Link>
        </div>
      </section>
    );
  }

  const handleBuyNow = () => {
    addToCart(product);
    router.push('/cart');
  };

  return (
    <>
      <section className="container-shell py-16">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-5">
            <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft">
              <ImageWithFallback src={activeImage} alt={product.name} className="h-[560px] w-full object-cover transition duration-700 hover:scale-105" />
            </div>
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((image, index) => (
                <button key={`${image}-${index}`} type="button" onClick={() => setActiveImage(image)} className={`overflow-hidden rounded-[1.5rem] border-2 transition ${activeImage === image ? 'border-cocoa' : 'border-transparent'}`}>
                  <ImageWithFallback src={image} alt={`${product.name} preview ${index + 1}`} className="h-28 w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
          <div className="premium-panel h-fit p-8 lg:sticky lg:top-28 md:p-10">
            <p className="text-xs uppercase tracking-[0.3em] text-stone-500">{product.category}</p>
            <h1 className="mt-4 font-serif text-5xl leading-none text-cocoa">{product.name}</h1>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <span className="font-serif text-4xl text-cocoa">${product.price}</span>
              <span className="rounded-full bg-sand px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-cocoa">★ {product.rating}</span>
              <span className="rounded-full border border-cocoa/10 px-4 py-2 text-xs uppercase tracking-[0.18em] text-stone-500">{product.material}</span>
            </div>
            <p className="mt-6 text-base leading-8 text-stone-600">{product.description}</p>
            <div className="mt-6 rounded-[1.5rem] bg-sand p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-stone-500">Story</p>
              <p className="mt-2 text-sm leading-7 text-stone-600">{product.story}</p>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button type="button" className="button-primary flex-1" onClick={() => addToCart(product)}>Add to Cart</button>
              <button type="button" className="button-secondary flex-1" onClick={handleBuyNow}>Buy Now</button>
            </div>
            <div className="mt-8 grid gap-4 border-t border-cocoa/10 pt-6 text-sm text-stone-600 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Made by Artisan</p>
                <p className="mt-2 font-medium text-cocoa">{product.artisan}</p>
                <p>{product.origin}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">Details</p>
                <p className="mt-2">{product.dimensions}</p>
                <p>Small-batch handcrafted finish</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-[#f4ece5] py-16">
        <div className="container-shell">
          <div className="max-w-3xl">
            <p className="eyebrow">Related Products</p>
            <h2 className="mt-3 font-serif text-5xl leading-none text-cocoa">More from this craft story</h2>
          </div>
          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">{relatedProducts.map((item) => <ProductCard key={item.id} product={item} />)}</div>
        </div>
      </section>
    </>
  );
}

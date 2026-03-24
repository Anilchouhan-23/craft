'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import ImageWithFallback from '@/components/ImageWithFallback';

export default function CartClient() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, isHydrated } = useCart();

  return (
    <section className="container-shell py-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="eyebrow">Cart</p><h1 className="mt-3 font-serif text-5xl leading-none text-cocoa">Your curated selection</h1></div>
        <Link href="/products" className="button-secondary">Continue Shopping</Link>
      </div>
      {!isHydrated ? (
        <div className="mt-10 premium-panel h-48 animate-pulse" />
      ) : cartItems.length === 0 ? (
        <div className="mt-10 premium-panel p-10 text-center">
          <h2 className="font-serif text-4xl text-cocoa">Your cart is empty</h2>
          <p className="mt-3 text-stone-600">Add a few artisan-made pieces to begin your collection.</p>
          <Link href="/products" className="button-primary mt-6">Browse Products</Link>
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5">
            {cartItems.map((item) => (
              <div key={item.id} className="premium-panel flex flex-col gap-5 p-5 sm:flex-row sm:items-center">
                <ImageWithFallback src={item.images[0]} alt={item.name} className="h-32 w-full rounded-[1.5rem] object-cover sm:w-36" />
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.25em] text-stone-500">{item.category}</p>
                  <h2 className="mt-2 font-serif text-3xl leading-none text-cocoa">{item.name}</h2>
                  <p className="mt-3 text-sm text-stone-600">{item.artisan}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <div className="flex items-center rounded-full border border-cocoa/10 bg-white px-2 py-1">
                      <button type="button" className="h-8 w-8 rounded-full text-cocoa" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span className="min-w-[2rem] text-center text-sm font-medium text-cocoa">{item.quantity}</span>
                      <button type="button" className="h-8 w-8 rounded-full text-cocoa" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <button type="button" className="text-sm font-medium text-stone-500 underline-offset-4 hover:text-cocoa hover:underline" onClick={() => removeFromCart(item.id)}>Remove</button>
                  </div>
                </div>
                <div className="font-serif text-3xl text-cocoa">${item.price * item.quantity}</div>
              </div>
            ))}
          </div>
          <div className="premium-panel h-fit p-8 lg:sticky lg:top-28">
            <h2 className="font-serif text-4xl text-cocoa">Order Summary</h2>
            <div className="mt-6 space-y-4 text-sm text-stone-600">
              <div className="flex items-center justify-between"><span>Subtotal</span><span>${totalPrice.toFixed(2)}</span></div>
              <div className="flex items-center justify-between"><span>Shipping</span><span>Calculated at checkout</span></div>
              <div className="flex items-center justify-between"><span>Taxes</span><span>Applied where relevant</span></div>
            </div>
            <div className="mt-6 border-t border-cocoa/10 pt-6"><div className="flex items-center justify-between"><span className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">Total</span><span className="font-serif text-4xl text-cocoa">${totalPrice.toFixed(2)}</span></div></div>
            <button type="button" className="button-primary mt-8 w-full">Proceed to Checkout</button>
            <p className="mt-4 text-xs leading-6 text-stone-500">Checkout is UI-only in this demo. Cart items are saved locally in your browser.</p>
          </div>
        </div>
      )}
    </section>
  );
}

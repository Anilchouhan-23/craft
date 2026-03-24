'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import NavLinkItem from '@/components/NavLinkItem';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/products' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];
const policyItems = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Refund Policy', path: '/refund-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
];

export default function Navbar() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [showPolicies, setShowPolicies] = useState(false);
  const cartLabel = useMemo(() => (cartCount > 9 ? '9+' : cartCount), [cartCount]);

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-4">
      <div className="container-shell">
        <div className="premium-panel relative flex items-center justify-between px-5 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/10 bg-sand text-lg text-cocoa">✦</div>
            <div>
              <p className="font-serif text-2xl leading-none text-cocoa">CraftHarmony</p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-stone-500">craftharmony.art</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => <NavLinkItem key={item.path} href={item.path}>{item.label}</NavLinkItem>)}
            <div className="relative" onMouseEnter={() => setShowPolicies(true)} onMouseLeave={() => setShowPolicies(false)}>
              <button type="button" className={`text-sm font-medium transition ${policyItems.some((item) => item.path === pathname) ? 'text-cocoa' : 'text-stone-600 hover:text-cocoa'}`}>Policies</button>
              {showPolicies ? <div className="absolute right-0 top-8 w-64 rounded-3xl border border-cocoa/10 bg-white p-3 shadow-soft">{policyItems.map((item) => <Link key={item.path} href={item.path} className="block rounded-2xl px-4 py-3 text-sm text-stone-600 transition hover:bg-sand hover:text-cocoa">{item.label}</Link>)}</div> : null}
            </div>
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <button type="button" className="flex h-11 w-11 items-center justify-center rounded-full border border-cocoa/10 bg-white text-cocoa transition hover:bg-sand" aria-label="Wishlist">♡</button>
            <Link href="/cart" className="button-primary px-5 py-3 normal-case tracking-normal">Cart <span className="ml-2 rounded-full bg-white/15 px-2 py-0.5 text-xs">{cartLabel}</span></Link>
          </div>
          <button type="button" className="rounded-full border border-cocoa/10 bg-white px-4 py-2 text-sm font-medium text-cocoa lg:hidden" onClick={() => setIsOpen((prev) => !prev)} aria-label="Toggle navigation">Menu</button>
        </div>
        {isOpen ? <div className="premium-panel mt-3 p-4 lg:hidden"><div className="flex flex-col gap-2">
          {navItems.map((item) => <Link key={item.path} href={item.path} className="rounded-2xl px-4 py-3 text-sm font-medium text-stone-700 transition hover:bg-sand" onClick={() => setIsOpen(false)}>{item.label}</Link>)}
          <div className="mt-2 rounded-2xl border border-cocoa/10 p-3">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">Policies</p>
            <div className="mt-2 flex flex-col">
              {policyItems.map((item) => <Link key={item.path} href={item.path} className="rounded-2xl px-3 py-2 text-sm text-stone-600 transition hover:bg-sand hover:text-cocoa" onClick={() => setIsOpen(false)}>{item.label}</Link>)}
            </div>
          </div>
          <div className="mt-2 flex items-center gap-3">
            <button type="button" className="flex h-12 w-12 items-center justify-center rounded-full border border-cocoa/10 bg-white text-cocoa">♡</button>
            <Link href="/cart" className="button-primary flex-1 text-center normal-case tracking-normal" onClick={() => setIsOpen(false)}>Cart ({cartCount})</Link>
          </div>
        </div></div> : null}
      </div>
    </header>
  );
}

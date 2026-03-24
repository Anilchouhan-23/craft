import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-cocoa/10 bg-[#f5ede6]">
      <div className="container-shell grid gap-10 py-14 md:grid-cols-[1.2fr_0.8fr_0.8fr_1fr]">
        <div>
          <p className="font-serif text-3xl text-cocoa">CraftHarmony</p>
          <p className="mt-4 max-w-md text-sm leading-7 text-stone-600">A curated home for handmade objects, collectible craftsmanship, and stories rooted in culture, material, and slow design.</p>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-cocoa">Explore</h4>
          <div className="mt-5 space-y-3 text-sm text-stone-600">
            <Link className="block transition hover:text-cocoa" href="/products">Shop</Link>
            <Link className="block transition hover:text-cocoa" href="/about">About</Link>
            <Link className="block transition hover:text-cocoa" href="/contact">Contact</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-cocoa">Policies</h4>
          <div className="mt-5 space-y-3 text-sm text-stone-600">
            <Link className="block transition hover:text-cocoa" href="/privacy-policy">Privacy Policy</Link>
            <Link className="block transition hover:text-cocoa" href="/refund-policy">Refund Policy</Link>
            <Link className="block transition hover:text-cocoa" href="/terms-and-conditions">Terms & Conditions</Link>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-cocoa">Studio Contact</h4>
          <p className="mt-5 text-sm text-stone-600">hello@craftharmony.art</p>
          <p className="mt-2 text-sm text-stone-600">Jaipur · Curated globally</p>
          <p className="mt-4 text-xs uppercase tracking-[0.26em] text-stone-500">Where Tradition Meets Timeless Craft</p>
        </div>
      </div>
      <div className="border-t border-cocoa/10 py-5 text-center text-xs uppercase tracking-[0.24em] text-stone-500">© {new Date().getFullYear()} CraftHarmony. Crafted for meaningful living.</div>
    </footer>
  );
}

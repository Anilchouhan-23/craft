import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import SectionHeader from '@/components/SectionHeader';
import ImageWithFallback from '@/components/ImageWithFallback';
import { categories, collectionHighlights, products, testimonials } from '@/data/products';

export const metadata = {
  title: 'CraftHarmony | Luxury Handmade Marketplace',
  description: 'CraftHarmony is a premium handicraft marketplace where tradition meets timeless craft through pottery, textiles, wall art, and artisan decor.',
};

export default function HomePage() {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);
  const bestSellers = products.filter((product) => product.bestSeller).slice(0, 4);
  const shopCategories = categories.filter((item) => item !== 'All');

  return (
    <>
      <section className="container-shell py-8 md:py-10">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="premium-panel overflow-hidden bg-[linear-gradient(135deg,rgba(255,250,245,0.95),rgba(232,214,200,0.75))] p-8 md:p-12">
            <p className="eyebrow">Crafted Luxury · Handmade Legacy</p>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[0.95] text-cocoa md:text-7xl">Where Tradition Meets Timeless Craft</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600 md:text-lg">Discover rare, story-driven handicrafts shaped by artisans, textured by culture, and curated for elevated living.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/products" className="button-primary">Explore the Collection</Link>
              <Link href="/about" className="button-secondary">Meet the Artisans</Link>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              {[['100%', 'Handcrafted batches'], ['40+', 'Artisan partners'], ['4.9/5', 'Collector satisfaction']].map(([value, label]) => (
                <div key={label} className="rounded-[1.5rem] border border-white/60 bg-white/65 p-4">
                  <p className="font-serif text-3xl text-cocoa">{value}</p>
                  <p className="mt-1 text-sm text-stone-600">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
            <div className="premium-panel overflow-hidden p-3">
              <ImageWithFallback src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1400&q=80" alt="Artisan working carefully on handcrafted details" className="h-[320px] w-full rounded-[1.6rem] object-cover md:h-[360px]" />
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
              <div className="premium-panel overflow-hidden p-3">
                <ImageWithFallback src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80" alt="Close-up of handcrafted beadwork texture" className="h-44 w-full rounded-[1.4rem] object-cover" />
              </div>
              <div className="premium-panel overflow-hidden p-3">
                <ImageWithFallback src="https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=1200&q=80" alt="Wood grain detail of artisan-made wooden craft" className="h-44 w-full rounded-[1.4rem] object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <SectionHeader eyebrow="Featured Collections" title="Curated categories for collectors of meaningful design" description="Explore immersive collections shaped by material, process, and the quiet beauty of human craftsmanship." />
        <div className="mt-10 grid gap-6 lg:grid-cols-4">
          {collectionHighlights.map((collection) => (
            <div key={collection.title} className="group premium-panel overflow-hidden p-3 transition duration-500 hover:-translate-y-1">
              <div className="overflow-hidden rounded-[1.6rem]">
                <ImageWithFallback src={collection.image} alt={collection.title} className="h-72 w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <div className="p-4">
                <h3 className="font-serif text-3xl text-cocoa">{collection.title}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">{collection.copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-[#f4ece5] py-16">
        <div className="container-shell">
          <SectionHeader eyebrow="Shop by Category" title="Designed to feel rare, warm, and deeply personal" description="Browse premium craft categories curated for modern homes and thoughtful gifting." centered />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {shopCategories.map((category, index) => (
              <Link key={category} href={`/products?category=${encodeURIComponent(category)}`} className="premium-panel group p-6 transition duration-500 hover:-translate-y-1">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-sm font-semibold text-cocoa shadow-soft">0{index + 1}</div>
                <h3 className="mt-8 font-serif text-3xl text-cocoa">{category}</h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">Thoughtful, tactile pieces selected for premium styling and soulful interiors.</p>
                <span className="mt-6 inline-flex text-sm font-semibold text-cocoa transition group-hover:translate-x-1">Browse category →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <SectionHeader eyebrow="Featured Pieces" title="Collector-worthy objects with modern heirloom appeal" description="A handpicked edit of premium pieces with rich materiality, refined silhouettes, and artisanal provenance." />
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">{featuredProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="container-shell py-8">
        <div className="grid gap-8 rounded-[2rem] bg-cocoa px-8 py-10 text-white md:grid-cols-[0.9fr_1.1fr] md:px-12">
          <div>
            <p className="eyebrow text-white/70">Our Story</p>
            <h2 className="mt-4 font-serif text-5xl leading-none">Crafted slowly. Collected thoughtfully.</h2>
          </div>
          <div>
            <p className="text-base leading-8 text-white/80">CraftHarmony is a curated marketplace for handmade objects that carry cultural richness, tactile beauty, and a visible human touch. We work with artisans and small studios whose methods respect material, heritage, and time.</p>
            <Link href="/about" className="button-secondary mt-6 border-white/20 bg-white/10 text-white hover:bg-white/15 hover:text-white">Read the Brand Story</Link>
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <SectionHeader eyebrow="Best Sellers" title="Pieces clients return for again and again" description="Trusted favorites chosen for gifting, styling, and daily rituals of elevated living." />
        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">{bestSellers.map((product) => <ProductCard key={product.id} product={product} />)}</div>
      </section>

      <section className="bg-[#f4ece5] py-16">
        <div className="container-shell">
          <SectionHeader eyebrow="Testimonials" title="A premium experience shaped by trust and craftsmanship" description="Collectors, stylists, and conscious shoppers share why CraftHarmony feels distinctly rare." centered />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="premium-panel p-8">
                <p className="font-serif text-3xl text-cocoa">“</p>
                <p className="mt-2 text-base leading-8 text-stone-600">{item.quote}</p>
                <p className="mt-6 font-semibold text-cocoa">{item.name}</p>
                <p className="text-sm uppercase tracking-[0.2em] text-stone-500">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell pb-6 pt-16">
        <div className="premium-panel overflow-hidden px-8 py-10 md:px-12">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_0.95fr]">
            <div>
              <p className="eyebrow">Private Journal</p>
              <h2 className="mt-4 font-serif text-5xl leading-none text-cocoa">Receive new arrivals, artisan stories, and quiet luxury inspiration.</h2>
            </div>
            <form className="flex flex-col gap-4 sm:flex-row">
              <input type="email" placeholder="Enter your email" className="h-14 flex-1 rounded-full border border-cocoa/10 bg-white px-6 text-stone-700 outline-none transition focus:border-cocoa" />
              <button type="submit" className="button-primary whitespace-nowrap">Join Newsletter</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

import ImageWithFallback from '@/components/ImageWithFallback';

export const metadata = {
  title: 'About CraftHarmony',
  description: 'Learn how CraftHarmony celebrates culture, artisans, and premium handmade design.',
};

export default function AboutPage() {
  return (
    <>
      <section className="container-shell py-16">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="eyebrow">About CraftHarmony</p>
            <h1 className="mt-4 font-serif text-5xl leading-[0.95] text-cocoa md:text-7xl">A luxury handicraft marketplace shaped by culture, makers, and meaningful design.</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-stone-600">CraftHarmony curates handmade objects with provenance, artistry, and tactile beauty. Each piece is selected to feel personal, collectible, and deeply rooted in craft traditions that deserve enduring attention.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <ImageWithFallback src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=1200&q=80" alt="Artisan in workshop" className="h-full min-h-[320px] w-full rounded-[2rem] object-cover shadow-soft" />
            <ImageWithFallback src="https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80" alt="Craft details" className="h-full min-h-[320px] w-full rounded-[2rem] object-cover shadow-soft" />
          </div>
        </div>
      </section>
      <section className="bg-[#f4ece5] py-16">
        <div className="container-shell grid gap-6 md:grid-cols-3">
          <div className="premium-panel p-8"><p className="eyebrow">Mission</p><h2 className="mt-4 font-serif text-4xl text-cocoa">Empower local artisans</h2><p className="mt-4 leading-8 text-stone-600">We create a premium digital showcase for independent makers and studios whose work deserves thoughtful presentation and fair value.</p></div>
          <div className="premium-panel p-8"><p className="eyebrow">Vision</p><h2 className="mt-4 font-serif text-4xl text-cocoa">Preserve living craft</h2><p className="mt-4 leading-8 text-stone-600">CraftHarmony helps handmade traditions remain visible, relevant, and commercially sustainable in modern homes across the world.</p></div>
          <div className="premium-panel p-8"><p className="eyebrow">Sustainability</p><h2 className="mt-4 font-serif text-4xl text-cocoa">Slow design over trends</h2><p className="mt-4 leading-8 text-stone-600">Small-batch production, material respect, and slower release cycles help us celebrate craft without chasing disposable trends.</p></div>
        </div>
      </section>
      <section className="container-shell py-16">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <ImageWithFallback src="https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=1200&q=80" alt="Premium handcrafted details" className="h-full min-h-[340px] w-full rounded-[2rem] object-cover shadow-soft" />
          <div className="premium-panel p-8 md:p-10">
            <p className="eyebrow">Artisan First</p>
            <h3 className="mt-4 font-serif text-5xl leading-none text-cocoa">We build trust by honoring the hands behind every object.</h3>
            <p className="mt-5 leading-8 text-stone-600">Each product page highlights the maker, material, and place of origin so customers know exactly what they are welcoming into their homes. That transparency turns browsing into connection, and commerce into appreciation.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[['Small Batch', 'Craft-led production'], ['Story Driven', 'Every piece has provenance'], ['Premium Trust', 'Clear policies and careful quality']].map(([title, copy]) => (
                <div key={title} className="rounded-[1.5rem] bg-sand p-4"><p className="font-semibold text-cocoa">{title}</p><p className="mt-2 text-sm text-stone-600">{copy}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

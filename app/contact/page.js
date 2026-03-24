import SectionHeader from '@/components/SectionHeader';
import ContactForm from '@/components/ContactForm';

export const metadata = {
  title: 'Contact CraftHarmony',
  description: 'Reach CraftHarmony for product inquiries, collaborations, and customer support.',
};

export default function ContactPage() {
  return (
    <section className="container-shell py-16">
      <SectionHeader eyebrow="Contact" title="Let’s help you find the right handcrafted piece" description="For product questions, styling guidance, gifting requests, or collaborations, send us a note and our team will respond with care." />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <ContactForm />
        <div className="space-y-6">
          <div className="premium-panel p-8 md:p-10">
            <p className="eyebrow">Studio</p>
            <h3 className="mt-3 font-serif text-4xl text-cocoa">CraftHarmony</h3>
            <p className="mt-4 text-stone-600">hello@craftharmony.art</p>
            <p className="mt-2 text-stone-600">Jaipur, India · Shipping globally</p>
            <p className="mt-5 text-sm leading-7 text-stone-600">We usually reply within 1–2 business days with product details, custom sourcing help, or support.</p>
          </div>
          <div className="premium-panel overflow-hidden p-2">
            <iframe title="CraftHarmony location map" src="https://www.google.com/maps?q=Jaipur%2C%20India&z=12&output=embed" className="h-[340px] w-full rounded-[1.6rem] border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </div>
      </div>
    </section>
  );
}

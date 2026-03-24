export const metadata = {
  title: "Terms & Conditions",
  description: "Review the terms that govern the use of CraftHarmony and all website purchases.",
};

const sections = [
  {
    "heading": "Use of the website",
    "body": "By using CraftHarmony, you agree to access the website lawfully and not misuse the platform, interfere with operations, or provide false information during purchase or inquiry."
  },
  {
    "heading": "Product authenticity and variation",
    "body": "Our products are handmade in small batches. Slight variations in glaze, weave, carving, texture, color, and dimensions are natural and should be expected as part of authentic craftsmanship."
  },
  {
    "heading": "Orders and availability",
    "body": "All orders are subject to acceptance and availability. CraftHarmony reserves the right to limit quantities, correct pricing errors, or cancel orders when stock or fulfillment issues occur."
  }
];

export default function PolicyPage() {
  return (
    <section className="container-shell py-16">
      <div className="mx-auto max-w-4xl premium-panel p-8 md:p-12">
        <p className="eyebrow">Policies</p>
        <h1 className="mt-4 font-serif text-5xl leading-none text-cocoa">Terms & Conditions</h1>
        <p className="mt-4 text-base leading-8 text-stone-600">Review the terms that govern the use of CraftHarmony and all website purchases.</p>
        <div className="mt-10 space-y-8">
          {sections.map((section) => (
            <div key={section.heading} className="rounded-[1.5rem] border border-cocoa/8 bg-white/60 p-6">
              <h2 className="font-serif text-3xl text-cocoa">{section.heading}</h2>
              <p className="mt-3 leading-8 text-stone-600">{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

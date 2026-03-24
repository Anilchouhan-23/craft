export const metadata = {
  title: "Privacy Policy",
  description: "Learn how CraftHarmony collects, uses, and safeguards customer information.",
};

const sections = [
  {
    "heading": "Information we collect",
    "body": "We may collect personal details including your name, email address, shipping information, and order details when you browse, purchase, or contact us through the website."
  },
  {
    "heading": "How we use information",
    "body": "Collected data is used to process orders, provide customer support, improve the site experience, communicate updates, and maintain service quality and security."
  },
  {
    "heading": "Protection and sharing",
    "body": "CraftHarmony takes reasonable administrative and technical steps to protect customer data. We do not sell personal data, and we only share information with trusted service providers needed to operate the business."
  }
];

export default function PolicyPage() {
  return (
    <section className="container-shell py-16">
      <div className="mx-auto max-w-4xl premium-panel p-8 md:p-12">
        <p className="eyebrow">Policies</p>
        <h1 className="mt-4 font-serif text-5xl leading-none text-cocoa">Privacy Policy</h1>
        <p className="mt-4 text-base leading-8 text-stone-600">Learn how CraftHarmony collects, uses, and safeguards customer information.</p>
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

export const metadata = {
  title: "Refund Policy",
  description: "Understand returns, exchanges, and refund processing for CraftHarmony orders.",
};

const sections = [
  {
    "heading": "Returns window",
    "body": "Eligible items may be returned within 7 days of delivery when unused, undamaged, and in original packaging. To start a return, customers should contact our support team before shipping any item back."
  },
  {
    "heading": "Refund processing",
    "body": "Once the returned piece is received and inspected, approved refunds are issued to the original payment method within 5 to 10 business days. Shipping fees are non-refundable unless the item arrived damaged or incorrect."
  },
  {
    "heading": "Non-returnable items",
    "body": "Customized, made-to-order, final sale, or heavily discounted items are not eligible for return unless there is a manufacturing defect or transit damage."
  }
];

export default function PolicyPage() {
  return (
    <section className="container-shell py-16">
      <div className="mx-auto max-w-4xl premium-panel p-8 md:p-12">
        <p className="eyebrow">Policies</p>
        <h1 className="mt-4 font-serif text-5xl leading-none text-cocoa">Refund Policy</h1>
        <p className="mt-4 text-base leading-8 text-stone-600">Understand returns, exchanges, and refund processing for CraftHarmony orders.</p>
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

import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="container-shell py-16">
      <div className="glass-card mx-auto max-w-2xl p-12 text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-stone-500">404</p>
        <h1 className="mt-4 text-4xl font-semibold text-cocoa">This page wandered off</h1>
        <p className="mt-4 leading-8 text-stone-600">The destination you are looking for doesn’t exist, but there are plenty of beautiful handmade pieces waiting in the shop.</p>
        <Link href="/" className="button-primary mt-8">Back to home</Link>
      </div>
    </section>
  );
}

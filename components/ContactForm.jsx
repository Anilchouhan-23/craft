'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
    }, 700);
  };

  return (
    <form onSubmit={handleSubmit} className="premium-panel p-8 md:p-10">
      <div className="space-y-5">
        <label className="block text-sm font-medium text-cocoa">Name
          <input name="name" value={form.name} onChange={handleChange} className="mt-2 h-12 w-full rounded-full border border-cocoa/10 bg-white px-5 outline-none transition focus:border-cocoa" required />
        </label>
        <label className="block text-sm font-medium text-cocoa">Email
          <input name="email" type="email" value={form.email} onChange={handleChange} className="mt-2 h-12 w-full rounded-full border border-cocoa/10 bg-white px-5 outline-none transition focus:border-cocoa" required />
        </label>
        <label className="block text-sm font-medium text-cocoa">Message
          <textarea name="message" rows="6" value={form.message} onChange={handleChange} className="mt-2 w-full rounded-[1.75rem] border border-cocoa/10 bg-white px-5 py-4 outline-none transition focus:border-cocoa" required />
        </label>
        <button type="submit" className="button-primary">{status === 'loading' ? 'Sending...' : 'Send Message'}</button>
        {status === 'success' ? <p className="text-sm font-medium text-forest">Thanks for reaching out. We’ll be in touch soon.</p> : null}
      </div>
    </form>
  );
}

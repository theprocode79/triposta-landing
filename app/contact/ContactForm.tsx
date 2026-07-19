"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const prefill = searchParams.get("package") ?? "";
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    destination: prefill,
    dates: "",
    message: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Trip enquiry: ${form.destination || "General"}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nInterested in: ${form.destination}\nPreferred dates: ${form.dates}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:hello@triposta.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="card-glass p-10 text-center">
        <p className="text-4xl">🌴</p>
        <h3 className="mt-4 font-display text-2xl font-bold text-white">
          Thanks, {form.name || "traveller"}!
        </h3>
        <p className="mt-2 text-white/65">
          Your email app should have opened with your enquiry pre-filled — hit
          send and our team will reach out within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-glass grid gap-5 p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs uppercase tracking-wide text-white/50">Name</label>
          <input
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none focus:border-gold-400"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="mb-2 block text-xs uppercase tracking-wide text-white/50">Email</label>
          <input
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none focus:border-gold-400"
            placeholder="you@email.com"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="mb-2 block text-xs uppercase tracking-wide text-white/50">Phone</label>
          <input
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none focus:border-gold-400"
            placeholder="+91 98765 43210"
          />
        </div>
        <div>
          <label className="mb-2 block text-xs uppercase tracking-wide text-white/50">Destination / Package</label>
          <select
            value={form.destination}
            onChange={(e) => setForm({ ...form, destination: e.target.value })}
            className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white outline-none focus:border-gold-400"
          >
            <option value="">Not sure yet</option>
            <option value="Thailand">Thailand</option>
            <option value="Vietnam">Vietnam</option>
            <option value="Bali">Bali</option>
            {prefill && !["Thailand", "Vietnam", "Bali"].includes(prefill) && (
              <option value={prefill}>{prefill}</option>
            )}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-wide text-white/50">Preferred travel dates</label>
        <input
          value={form.dates}
          onChange={(e) => setForm({ ...form, dates: e.target.value })}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none focus:border-gold-400"
          placeholder="e.g. Second week of December, 5 pax"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs uppercase tracking-wide text-white/50">Tell us more</label>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none focus:border-gold-400"
          placeholder="Group size, budget, must-see spots..."
        />
      </div>

      <button type="submit" className="btn-primary mt-2 w-full">
        Send Enquiry
      </button>
    </form>
  );
}

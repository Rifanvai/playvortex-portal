"use client";
import { useState } from "react";
import { LegalPage } from "@/components/shell";
import { CONTACT_EMAIL } from "@/lib/site-config";
export default function Page() {
  const [sent, setSent] = useState(false);
  return <LegalPage title="Contact Us">
    <p>Questions, game suggestions, or a copyright concern? Send us a message.</p>
    {sent ? (
      <p className="rounded-2xl bg-emerald-500/15 p-5 font-bold text-emerald-800 ring-1 ring-emerald-400/30">
        Thank you — your message is ready in your email app. Press send there and we will reply as soon as we can.
      </p>
    ) : (
      <form className="space-y-3" onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const subject = encodeURIComponent(String(f.get("subject") || "Message"));
        const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        setSent(true);
      }}>
        <label className="block text-sm font-bold text-navy">Your name</label><input name="name" aria-label="Your name" required placeholder="Your name" className="w-full rounded-xl bg-[#E6FFFA] px-4 py-3 text-navy ring-1 ring-navy/10 outline-none focus:ring-cyan2" />
        <label className="block text-sm font-bold text-navy">Your email</label><input name="email" aria-label="Your email" type="email" required placeholder="Your email" className="w-full rounded-xl bg-[#E6FFFA] px-4 py-3 text-navy ring-1 ring-navy/10 outline-none focus:ring-cyan2" />
        <label className="block text-sm font-bold text-navy">Subject</label><input name="subject" aria-label="Subject" required placeholder="Subject" className="w-full rounded-xl bg-[#E6FFFA] px-4 py-3 text-navy ring-1 ring-navy/10 outline-none focus:ring-cyan2" />
        <label className="block text-sm font-bold text-navy">Your message</label><textarea name="message" aria-label="Your message" required rows={5} placeholder="Your message" className="w-full rounded-xl bg-[#E6FFFA] px-4 py-3 text-navy ring-1 ring-navy/10 outline-none focus:ring-cyan2" />
        <button className="rounded-full bg-navy px-6 py-3 font-black text-white hover:brightness-110">Send message</button>
      </form>
    )}
  </LegalPage>;
}

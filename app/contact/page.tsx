"use client";
import { useState } from "react";
import { LegalPage } from "@/components/shell";
export default function Page() {
  const [sent, setSent] = useState(false);
  return <LegalPage title="Contact Us">
    <p>Questions, game suggestions, or a copyright concern? Send us a message.</p>
    {sent ? (
      <p className="rounded-2xl bg-emerald-500/15 p-5 font-bold text-emerald-200 ring-1 ring-emerald-400/30">
        Thank you — your message is ready in your email app. Press send there and we will reply as soon as we can.
      </p>
    ) : (
      <form className="space-y-3" onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const subject = encodeURIComponent(String(f.get("subject") || "Message"));
        const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
        setSent(true);
      }}>
        <input name="name" required placeholder="Your name" className="w-full rounded-xl bg-[#0D1322] px-4 py-3 text-white ring-1 ring-white/10 outline-none focus:ring-indigo2" />
        <input name="email" type="email" required placeholder="Your email" className="w-full rounded-xl bg-[#0D1322] px-4 py-3 text-white ring-1 ring-white/10 outline-none focus:ring-indigo2" />
        <input name="subject" required placeholder="Subject" className="w-full rounded-xl bg-[#0D1322] px-4 py-3 text-white ring-1 ring-white/10 outline-none focus:ring-indigo2" />
        <textarea name="message" required rows={5} placeholder="Your message" className="w-full rounded-xl bg-[#0D1322] px-4 py-3 text-white ring-1 ring-white/10 outline-none focus:ring-indigo2" />
        <button className="rounded-full bg-gradient-to-r from-indigo2 to-cyan2 px-6 py-3 font-black text-white hover:brightness-110">Send message</button>
      </form>
    )}
  </LegalPage>;
}

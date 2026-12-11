"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import Tilt3D, { Depth } from "@/components/ui/Tilt3D";
import { SOCIAL_ICON_MAP, WhatsAppIcon } from "@/components/ui/SocialIcons";
import { useLang } from "@/components/providers/LanguageProvider";
import { pick } from "@/lib/i18n";
import { PROFILE } from "@/lib/constants";

export default function ContactSection() {
  const { t, lang } = useLang();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean } | null>(null);
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const nameLabel = lang === "id" ? "Nama" : "Name";
      const subject = encodeURIComponent(form.subject.trim());
      const body = encodeURIComponent(
        `${nameLabel}: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setStatus({ ok: true });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({ ok: false });
    } finally {
      setLoading(false);
    }
  }

  const fieldClass =
    "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-[#f6ecef] placeholder:text-[#8f7a82] outline-none transition focus:border-[#f0a0b5]";

  return (
    <section id="contact" className="section-padding">
      <div className="container-main grid items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-between py-2">
          <div>
            <h2 className="text-4xl font-black leading-[1.05] tracking-tight sm:text-6xl">
              {t.contact.title1}
              <br />
              <span className="text-[#f0a0b5]">{t.contact.title2}</span>
            </h2>
            <p className="mt-6 max-w-sm leading-7 text-[#b9a3aa]">{t.contact.desc}</p>
          </div>

          <Tilt3D
            max={10}
            wrapperClassName="mt-12"
            className="space-y-5 rounded-2xl border border-white/10 bg-[#1b0f14] p-6 text-sm"
          >
            <Depth z={35}>
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-3 text-[#f6ecef]/85 hover:text-white"
              >
                <Mail size={18} /> {PROFILE.email}
              </a>
            </Depth>
            <Depth z={30}>
              <a
                href={`tel:+${PROFILE.whatsapp}`}
                className="flex items-center gap-3 text-[#f6ecef]/85 hover:text-white"
              >
                <Phone size={18} /> {PROFILE.whatsappDisplay}
              </a>
            </Depth>
            <Depth z={25}>
              <p className="flex items-center gap-3 text-[#f6ecef]/85">
                <MapPin size={18} /> {pick(PROFILE.location, lang)}
              </p>
            </Depth>
            <Depth z={45}>
              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {PROFILE.socials.map((s) => {
                  const Icon = SOCIAL_ICON_MAP[s.name as keyof typeof SOCIAL_ICON_MAP];
                  return (
                    <a
                      key={s.name}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.name}
                      title={s.name}
                      className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-[#f6ecef] transition hover:border-[#f0a0b5]/60 hover:bg-[#8c2347]/40 hover:text-[#f0a0b5]"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  );
                })}
                <a
                  href={`https://wa.me/${PROFILE.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/5 text-[#f6ecef] transition hover:border-[#f0a0b5]/60 hover:bg-[#8c2347]/40 hover:text-[#f0a0b5]"
                >
                  <WhatsAppIcon className="h-[18px] w-[18px]" />
                </a>
              </div>
            </Depth>
          </Tilt3D>
        </div>

        {/* tilt dibuat sangat kecil agar form tetap nyaman dipakai */}
        <Tilt3D
          max={2.5}
          scale={1.005}
          glare={false}
          className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#2a1620] to-[#170c10] p-8 sm:p-10"
        >
          <form onSubmit={handleSubmit}>
            <h3 className="mb-7 text-xl font-bold">{t.contact.formTitle}</h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <input
                required
                maxLength={100}
                placeholder={t.contact.name}
                aria-label={t.contact.name}
                className={fieldClass}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <input
                required
                type="email"
                maxLength={254}
                placeholder={t.contact.email}
                aria-label={t.contact.email}
                className={fieldClass}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <input
              required
              maxLength={150}
              placeholder={t.contact.subject}
              aria-label={t.contact.subject}
              className={`${fieldClass} mt-4`}
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />

            <textarea
              required
              minLength={10}
              maxLength={5000}
              rows={5}
              placeholder={t.contact.message}
              aria-label={t.contact.messageLabel}
              className={`${fieldClass} mt-4 resize-none`}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />

            {status && (
              <p
                role="status"
                className={`mt-4 text-sm ${status.ok ? "text-emerald-300" : "text-[#f0a0b5]"}`}
              >
                {status.ok ? t.contact.ok : t.contact.fail}
              </p>
            )}

            <button
              disabled={loading}
              className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#8c2347] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#a62b57] disabled:opacity-50"
            >
              {loading ? t.contact.sending : t.contact.send}
              <Send size={16} />
            </button>
          </form>
        </Tilt3D>
      </div>
    </section>
  );
}

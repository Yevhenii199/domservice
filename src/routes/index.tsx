import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowRight, Check, Copy, Hammer, Home, KeyRound, MapPin, MessageCircle, Send, Sofa, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import hero from "@/assets/montenegro-home.asset.json";
import { contacts, copy, languages, messengerLinks, prepareRequest, type Language } from "@/lib/service-copy";

const ids = ["services", "process", "geography", "contacts"];
const icons = [Truck, Hammer, Sofa, KeyRound];

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "Ваш Дом в Черногории — переезды, ремонт и уход за домом" },
    { name: "description", content: "Переезды, строительные работы, помощь по дому и уход за недвижимостью в Подгорице и на побережье." },
    { property: "og:title", content: "Ваш Дом в Черногории — помощь по дому" },
    { property: "og:description", content: "Надёжная помощь с переездом, ремонтом и недвижимостью в Подгорице и на побережье." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: Index,
});

function Index() {
  const [language, setLanguage] = useState<Language>("ru");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: "", contact: "", service: 0, comment: "" });
  const t = copy[language];
  const message = prepareRequest(language, form);

  useEffect(() => {
    const saved = localStorage.getItem("doma-language");
    if (saved === "ru" || saved === "ua" || saved === "me") setLanguage(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = language === "ua" ? "uk" : language === "me" ? "sr-Latn-ME" : "ru";
  }, [language]);

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!form.name.trim() || !form.contact.trim()) return setError(true);
    setError(false); setCopied(false); setOpen(true);
  }
  async function copyText() { await navigator.clipboard.writeText(message); setCopied(true); }
  const requestLinks = messengerLinks(message);
  const directLinks = messengerLinks();
  const links = [{ label: t.wa, href: requestLinks.whatsapp }, { label: t.tg, href: requestLinks.telegram }];

  return <main className="overflow-hidden">
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5">
        <a href="#top" className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-2xl bg-primary text-primary-foreground"><Home /></span><span><strong className="block font-display text-xl leading-6">{t.brandShort}</strong><small className="text-xs text-muted-foreground">{t.brandTail}</small></span></a>
        <nav className="hidden gap-7 text-sm font-semibold lg:flex">{t.nav.map((item, i) => <a key={item} className="transition hover:text-primary" href={`#${ids[i]}`}>{item}</a>)}</nav>
        <div className="flex items-center gap-3"><div className="flex rounded-full border bg-card p-1 text-xs font-bold">{languages.map((item) => <Button key={item} aria-pressed={item === language} variant="ghost" onClick={() => { setLanguage(item); localStorage.setItem("doma-language", item); }} className="h-7 rounded-full px-2.5 text-xs aria-pressed:bg-primary aria-pressed:text-primary-foreground">{item.toUpperCase()}</Button>)}</div><Button asChild variant="cta" className="hidden sm:inline-flex"><a href="#contacts">{t.quick}</a></Button></div>
      </div>
    </header>

    <section id="top" className="relative">
      <img src={hero.url} alt="" className="absolute inset-0 h-full w-full object-cover" /><div className="hero-wash absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:py-20"><div className="max-w-xl"><p className="mb-6 flex items-center gap-2 text-xs font-extrabold text-primary"><MapPin className="size-4 shrink-0" />{t.location}</p><h1 className="whitespace-pre-line font-display text-5xl leading-[1.06] sm:text-7xl">{t.hero}</h1><p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground">{t.intro}</p><div className="mt-9 flex flex-wrap gap-3"><Button asChild variant="cta" size="xl"><a href="#contacts">{t.apply}<ArrowRight /></a></Button><Button asChild variant="soft" size="xl"><a href="#services">{t.explore}</a></Button></div></div>
      <div className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-primary/20 pt-6 lg:max-w-xl">{t.trust.map((item) => <p key={item} className="flex gap-2 text-xs font-bold"><Check className="size-4 text-primary" />{item}</p>)}</div>
      <div className="mt-16 inline-flex items-center gap-3 rounded-2xl bg-card/95 p-5 shadow-soft backdrop-blur lg:absolute lg:bottom-10 lg:right-5 lg:mt-0"><span className="grid size-10 place-items-center rounded-full bg-secondary text-primary"><Home /></span><p className="max-w-64 text-sm font-bold">{t.homeTag}</p></div></div>
    </section>

    <section id="services" className="bg-card py-20"><div className="mx-auto max-w-7xl px-5"><SectionTitle label={t.serviceLabel} title={t.serviceTitle} text={t.serviceIntro} /><div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">{t.services.map((service, i) => { const Icon = icons[i] ?? Home; return <article key={service.title} className="group flex flex-col rounded-2xl border bg-background p-6 shadow-soft transition hover:-translate-y-1 hover:border-primary/40"><span className="mb-7 grid size-12 place-items-center rounded-2xl bg-secondary text-primary transition group-hover:bg-primary group-hover:text-primary-foreground"><Icon /></span><h3 className="font-display text-2xl">{service.title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{service.description}</p><ul className="my-6 space-y-2 text-sm">{service.details.map((d) => <li key={d} className="flex gap-2"><Check className="size-4 shrink-0 text-primary" />{d}</li>)}</ul><a href="#contacts" onClick={() => setForm({ ...form, service: i })} className="mt-auto flex items-center justify-between border-t pt-5 text-sm font-bold text-primary">{service.tag}<ArrowRight className="size-4" /></a></article>; })}</div></div></section>

    <section id="process" className="mx-auto max-w-7xl px-5 py-20"><SectionTitle label={t.processLabel} title={t.processTitle} /><div className="mt-12 grid gap-5 md:grid-cols-4">{t.steps.map((step, i) => <div key={step.title} className="rounded-2xl bg-card p-6 shadow-soft"><span className="font-display text-5xl text-accent">0{i + 1}</span><h3 className="mt-6 text-lg font-extrabold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{step.text}</p></div>)}</div></section>

    <section id="geography" className="bg-primary py-20 text-primary-foreground"><div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2"><div><p className="text-xs font-extrabold tracking-[0.18em] opacity-75">{t.geoLabel}</p><h2 className="mt-4 font-display text-4xl sm:text-5xl">{t.geoTitle}</h2><p className="mt-6 max-w-xl leading-7 opacity-85">{t.geoText}</p></div><div className="rounded-2xl bg-primary-foreground/10 p-6"><div className="flex flex-wrap gap-3">{t.cities.map((city, i) => <span key={city} className={`rounded-full px-4 py-2 font-bold ${i === 0 ? "bg-accent text-accent-foreground" : "bg-primary-foreground/15"}`}><MapPin className="mr-1 inline size-4" />{city}</span>)}</div><p className="mt-8 border-t border-primary-foreground/20 pt-5 text-sm opacity-85">{t.geoNote}</p></div></div></section>

    <section id="contacts" className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[.8fr_1.2fr]"><SectionTitle label={t.formLabel} title={t.formTitle} text={t.formText} /><form onSubmit={submit} className="grid gap-5 rounded-2xl bg-card p-6 shadow-soft sm:grid-cols-2 sm:p-8"><Field label={t.name}><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={t.namePlaceholder} className="input-base" /></Field><Field label={t.contact}><input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} placeholder={t.contactPlaceholder} className="input-base" /></Field><Field label={t.service} wide><select value={form.service} onChange={(e) => setForm({ ...form, service: Number(e.target.value) })} className="input-base">{t.services.map((s, i) => <option key={s.title} value={i}>{s.title}</option>)}</select></Field><Field label={t.comment} wide><textarea value={form.comment} onChange={(e) => setForm({ ...form, comment: e.target.value })} placeholder={t.commentPlaceholder} rows={5} className="input-base resize-none" /></Field>{error && <p className="text-sm font-bold text-destructive sm:col-span-2">{t.required}</p>}<Button variant="cta" size="xl" className="sm:col-span-2">{t.submit}<Send /></Button><p className="text-center text-xs text-muted-foreground sm:col-span-2">{t.privacy}</p></form></section>

    <footer className="border-t bg-card"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-10 md:flex-row md:items-center md:justify-between"><div><strong className="font-display text-2xl">{t.brand}</strong><p className="mt-2 text-sm text-muted-foreground">{t.footerText}</p></div><div><p className="font-bold">{t.footerContact}</p><a href={directLinks.whatsapp} target="_blank" rel="noreferrer" className="mt-1 block text-sm text-muted-foreground hover:text-primary">{contacts.whatsapp}</a><a href={directLinks.telegram} target="_blank" rel="noreferrer" className="mt-1 block text-sm text-muted-foreground hover:text-primary">{contacts.telegram}</a></div><div className="flex gap-2"><Button asChild variant="soft"><a href={directLinks.whatsapp} target="_blank" rel="noreferrer"><MessageCircle />WhatsApp</a></Button><Button asChild variant="soft"><a href={directLinks.telegram} target="_blank" rel="noreferrer"><Send />Telegram</a></Button></div></div><p className="pb-8 text-center text-xs text-muted-foreground">© 2026 {t.brand}. {t.rights}</p></footer>

    <Dialog open={open} onOpenChange={setOpen}><DialogContent className="rounded-2xl"><DialogHeader><span className="mb-3 grid size-12 place-items-center rounded-full bg-secondary text-primary"><Check /></span><DialogTitle className="font-display text-3xl">{t.ready}</DialogTitle><DialogDescription>{t.readyText}</DialogDescription></DialogHeader><pre className="whitespace-pre-wrap rounded-2xl bg-background p-4 font-sans text-sm leading-6">{message}</pre>{links.length ? links.map((link) => <Button asChild key={link.href} variant="cta" size="xl"><a href={link.href} target="_blank" rel="noreferrer">{link.label}</a></Button>) : <p className="text-sm text-muted-foreground">{t.noContacts}</p>}<div className="grid gap-2 sm:grid-cols-2"><Button variant="soft" onClick={copyText}><Copy />{copied ? t.copied : t.copy}</Button><Button variant="outline" className="rounded-full" onClick={() => setOpen(false)}>{t.edit}</Button></div></DialogContent></Dialog>
  </main>;
}

function SectionTitle({ label, title, text }: { label: string; title: string; text?: string }) { return <div><p className="text-xs font-extrabold tracking-[0.18em] text-primary">{label}</p><h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight sm:text-5xl">{title}</h2>{text && <p className="mt-5 max-w-xl leading-7 text-muted-foreground">{text}</p>}</div>; }
function Field({ label, wide, children }: { label: string; wide?: boolean; children: React.ReactNode }) { return <label className={`grid gap-2 text-sm font-bold ${wide ? "sm:col-span-2" : ""}`}>{label}{children}</label>; }
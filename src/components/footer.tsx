import Link from "next/link";
import { Phone, Mail, MapPin, Globe, ShieldCheck, BadgeCheck } from "lucide-react";
import { Logo } from "./ui";
import { footer, site } from "@/lib/site";

function Col({ title, links }: { title: string; links: { name: string; href: string }[] }) {
  return (
    <div>
      <h3 className="font-sans text-[0.78rem] font-medium uppercase tracking-[0.04em] text-white mb-5">{title}</h3>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l.name}>
            <Link href={l.href} className="text-[0.92rem] text-white/60 hover:text-white transition-colors">{l.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

const SocialIcon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden><path d={d} /></svg>
);
const socials = [
  { name: "Instagram", href: site.social.instagram, d: "M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.7.2-2.1.4-.5.2-.9.4-1.3.8-.4.4-.6.8-.8 1.3-.2.4-.3 1-.4 2.1C2.6 8.5 2.6 8.9 2.6 12s0 3.5.1 4.7c.1 1.1.2 1.7.4 2.1.2.5.4.9.8 1.3.4.4.8.6 1.3.8.4.2 1 .3 2.1.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.7-.2 2.1-.4.5-.2.9-.4 1.3-.8.4-.4.6-.8.8-1.3.2-.4.3-1 .4-2.1.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.7-.4-2.1-.2-.5-.4-.9-.8-1.3-.4-.4-.8-.6-1.3-.8-.4-.2-1-.3-2.1-.4C15.5 4 15.1 4 12 4zm0 3.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zm0 8a3.1 3.1 0 100-6.2 3.1 3.1 0 000 6.2zm5.1-8.2a1.1 1.1 0 110-2.3 1.1 1.1 0 010 2.3z" },
  { name: "LinkedIn", href: site.social.linkedin, d: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.3V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 110-4.2 2.1 2.1 0 010 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z" },
  { name: "YouTube", href: site.social.youtube, d: "M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" },
  { name: "WhatsApp", href: site.whatsapp, d: "M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1112 21.8zm8.4-18.2A11.8 11.8 0 001.7 17.9L0 24l6.3-1.7A11.8 11.8 0 0024 12c0-3.2-1.2-6.1-3.6-8.4z" },
];

export function Footer() {
  return (
    <footer className="on-ink relative overflow-hidden bg-night text-white/65 mt-auto">
      <div className="wrap relative">
        <div className="flex flex-wrap items-center justify-between gap-6 py-8 border-b border-white/10">
          <Logo light />
          <ul className="flex gap-1">
            {socials.map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} className="grid place-items-center size-10 rounded-[10px] text-white/75 hover:bg-white/10 hover:text-white transition-colors">
                  <SocialIcon d={s.d} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_1.05fr_1fr_1.3fr] lg:divide-x divide-white/10 border-b border-white/10">
          <div className="py-10 lg:pr-8">
            <p className="text-[0.92rem] leading-relaxed text-white/60 max-w-sm">{site.description}</p>
            <p className="mt-5 flex items-center gap-2 text-sm"><Globe className="size-4 text-white/45" aria-hidden /> www.quickforex.in</p>
            <p className="mt-2 flex items-start gap-2 text-sm"><BadgeCheck className="size-4 mt-0.5 text-white/45 shrink-0" aria-hidden /> Published branch directory · confirm service before visiting</p>
          </div>
          <div className="py-10 lg:px-8"><Col title="Quick Links" links={footer.quick} /></div>
          <div className="py-10 lg:px-8"><Col title="Our Services" links={footer.services} /></div>
          <div className="py-10 lg:px-8"><Col title="For Businesses" links={footer.business} /></div>
          <div className="py-10 lg:pl-8">
            <h3 className="font-sans text-[0.78rem] font-medium uppercase tracking-[0.04em] text-white mb-5">Contact Us</h3>
            <ul className="space-y-4 text-[0.92rem]">
              <li className="flex gap-3"><Phone className="size-4 mt-1 text-white/45 shrink-0" aria-hidden />
                <span><a href={site.phoneHref} className="text-white hover:underline tnum">{site.phone}</a><span className="block text-xs text-white/45">Call · WhatsApp</span></span>
              </li>
              <li className="flex gap-3 min-w-0"><Mail className="size-4 mt-1 text-white/45 shrink-0" aria-hidden /><a href={`mailto:${site.email}`} className="text-white hover:underline break-all">{site.email}</a></li>
              <li className="flex gap-3"><MapPin className="size-4 mt-1 text-white/45 shrink-0" aria-hidden /><span>{site.address}</span></li>
            </ul>
          </div>
        </div>
        <div className="py-8 flex gap-3 items-start max-w-3xl">
          <ShieldCheck className="size-5 text-[#b9a4ff] shrink-0 mt-0.5" aria-hidden />
          <p className="text-sm"><span className="font-medium text-white">Transaction checks. </span>Each booking remains subject to its purpose, customer details, documents, eligibility and available processing route.</p>
        </div>
        <div className="pb-8 flex flex-col-reverse gap-5 lg:flex-row lg:items-center lg:justify-between text-sm">
          <p className="text-white/45">© {new Date().getFullYear()} Quick Forex Limited. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {footer.legal.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/55 hover:text-white">{l.name}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative select-none" aria-hidden>
        <p className="wrap font-display font-bold tracking-[-0.06em] leading-[0.8] text-[clamp(3rem,16vw,14.3rem)] whitespace-nowrap translate-y-[14%] bg-[linear-gradient(180deg,#8f6bff_0%,#6720ff_45%,#2a0f80_100%)] bg-clip-text text-transparent">
          Quick Forex
        </p>
        <div className="absolute inset-0 dotgrid opacity-60 [mask-image:linear-gradient(180deg,transparent,#000)]" />
      </div>
    </footer>
  );
}

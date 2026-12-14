"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as NavigationMenu from "@radix-ui/react-navigation-menu";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Menu, X, UserRound, Clock3, Plane, GraduationCap, Building2 } from "lucide-react";
import { clsx } from "clsx";
import { Logo, LiveDot } from "./ui";
import { useRates } from "./rates-provider";
import { TICKER, buyRate, num } from "@/lib/rates";
import { mainNav, solutions } from "@/lib/site";

const groupIcon = [Plane, GraduationCap, Building2];

function Ticker() {
  const { mid } = useRates();
  const row = (dup: boolean) =>
    TICKER.map((c) => (
      <li key={c + dup} className="flex items-baseline gap-2 px-5" aria-hidden={dup || undefined}>
        <span className="font-semibold text-white">{c}</span>
        <span className="tnum text-white/75">₹{num(buyRate(mid[c]))}</span>
      </li>
    ));
  return (
    <div className="bg-ink text-[0.8rem] h-9 flex items-center overflow-hidden" aria-label="Indicative customer rates">
      <div className="flex items-center gap-2 pl-4 pr-3 h-full bg-ink relative z-10 text-marigold font-semibold shrink-0">
        <LiveDot /> Live
      </div>
      <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)]">
        <ul className="flex w-max pl-6 animate-tick hover:[animation-play-state:paused]">
          {row(false)}
          {row(true)}
        </ul>
      </div>
    </div>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const solutionsActive = ["/services", ...solutions.flatMap((g) => g.items.map((i) => i.href))].includes(pathname);

  return (
    <>
      <Ticker />
      <div className="bg-marigold-wash text-[#5c3d06] text-[0.8rem] border-b border-[#f1dfb8]">
        <p className="wrap py-2 flex items-center justify-center gap-2 text-center">
          <Clock3 className="size-3.5 shrink-0 hidden sm:block" aria-hidden />
          <span>
            <strong className="font-semibold">Buy/Sell rates can change until a lock is confirmed</strong>
            <span className="hidden sm:inline"> — lock yours before it moves or </span>
            <Link href="/contact" className="underline underline-offset-2 ml-1 sm:ml-0">set an alert</Link>
          </span>
        </p>
      </div>
      <header className={clsx("sticky top-0 z-50 bg-paper/90 backdrop-blur-md transition-shadow", scrolled ? "shadow-[0_1px_0_var(--color-rule)]" : "")}>
        <div className="wrap flex items-center justify-between h-[72px] gap-6">
          <Logo />
          <NavigationMenu.Root className="hidden lg:block relative" delayDuration={80}>
            <NavigationMenu.List className="flex items-center gap-1">
              {mainNav.slice(0, 2).map((n) => (
                <NavItem key={n.href} href={n.href} active={pathname === n.href}>{n.name}</NavItem>
              ))}
              <NavigationMenu.Item>
                <NavigationMenu.Trigger
                  className={clsx(
                    "group flex items-center gap-1.5 h-10 px-3.5 rounded-full text-[0.92rem] font-medium transition-colors",
                    solutionsActive ? "text-ink bg-white ring-1 ring-rule" : "text-body hover:text-ink hover:bg-white/70",
                  )}
                >
                  Solutions
                  <span className="text-[0.7rem] font-semibold tnum text-cobalt bg-cobalt-wash rounded-full px-1.5 py-px">14</span>
                  <ChevronDown className="size-4 transition-transform group-data-[state=open]:rotate-180" aria-hidden />
                </NavigationMenu.Trigger>
                <NavigationMenu.Content className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[min(920px,92vw)]">
                  <div className="panel shadow-[0_24px_60px_-20px_rgb(11_31_51/0.35)] p-3 grid grid-cols-[1.25fr_1fr_1.25fr] gap-1">
                    {solutions.map((g, gi) => {
                      const Icon = groupIcon[gi];
                      return (
                        <div key={g.label} className={clsx("p-3 rounded-2xl", gi === 1 && "bg-paper")}>
                          <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-muted px-2 mb-2">
                            <Icon className="size-4 text-cobalt" aria-hidden /> {g.label}
                          </p>
                          <ul>
                            {g.items.map((it) => (
                              <li key={it.href}>
                                <NavigationMenu.Link asChild>
                                  <Link href={it.href} className="block rounded-xl px-2 py-2.5 hover:bg-cobalt-wash/70 transition-colors">
                                    <span className="flex items-center gap-2 text-[0.92rem] font-semibold text-ink">
                                      {it.name}
                                      {it.isNew && <span className="text-[0.65rem] font-bold text-mint bg-mint-wash rounded px-1.5 py-px">New</span>}
                                    </span>
                                    <span className="block text-[0.8rem] text-muted mt-0.5 leading-snug">{it.desc}</span>
                                  </Link>
                                </NavigationMenu.Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                    <div className="col-span-3 flex items-center justify-between border-t border-rule-2 mt-1 pt-3 px-4 pb-1 text-sm">
                      <span className="text-muted">Every service has its own availability, documents and confirmation steps.</span>
                      <NavigationMenu.Link asChild>
                        <Link href="/services" className="link">All services</Link>
                      </NavigationMenu.Link>
                    </div>
                  </div>
                </NavigationMenu.Content>
              </NavigationMenu.Item>
              {mainNav.slice(2).map((n) => (
                <NavItem key={n.href} href={n.href} active={pathname === n.href}>{n.name}</NavItem>
              ))}
            </NavigationMenu.List>
          </NavigationMenu.Root>

          <div className="flex items-center gap-2">
            <Link href="/login" className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3 text-[0.92rem] font-medium text-ink hover:text-cobalt">
              <UserRound className="size-4" aria-hidden /> Login
            </Link>
            <Link href="/start" className="btn btn-primary btn-sm hidden sm:inline-flex">Get Started</Link>
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger className="lg:hidden grid place-items-center size-11 rounded-full bg-white ring-1 ring-rule" aria-label="Open menu">
                <Menu className="size-5 text-ink" />
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/40 backdrop-blur-sm" />
                <Dialog.Content className="fixed inset-y-0 right-0 z-[70] w-full max-w-sm bg-white overflow-y-auto overscroll-contain">
                  <div className="flex items-center justify-between px-5 h-[72px] border-b border-rule-2">
                    <Dialog.Title className="font-display font-semibold text-ink">Menu</Dialog.Title>
                    <Dialog.Close className="grid place-items-center size-11 rounded-full ring-1 ring-rule" aria-label="Close menu">
                      <X className="size-5 text-ink" />
                    </Dialog.Close>
                  </div>
                  <nav className="px-5 py-4">
                    <ul className="divide-y divide-rule-2">
                      {mainNav.map((n) => (
                        <li key={n.href}><Link href={n.href} className="block py-3.5 font-semibold text-ink">{n.name}</Link></li>
                      ))}
                    </ul>
                    {solutions.map((g) => (
                      <div key={g.label} className="mt-6">
                        <p className="text-sm font-semibold text-muted mb-2">{g.label}</p>
                        <ul className="grid gap-1">
                          {g.items.map((it) => (
                            <li key={it.href}>
                              <Link href={it.href} className="block rounded-lg px-3 py-2.5 bg-paper">
                                <span className="block text-[0.92rem] font-semibold text-ink">{it.name}</span>
                                <span className="block text-xs text-muted">{it.desc}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <div className="grid grid-cols-2 gap-2 mt-8 pb-6">
                      <Link href="/login" className="btn btn-ghost">Login</Link>
                      <Link href="/start" className="btn btn-primary">Get Started</Link>
                    </div>
                  </nav>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
      </header>
    </>
  );
}

function NavItem({ href, active, children }: { href: string; active: boolean; children: React.ReactNode }) {
  return (
    <NavigationMenu.Item>
      <NavigationMenu.Link asChild active={active}>
        <Link
          href={href}
          className={clsx(
            "flex items-center h-10 px-3.5 rounded-full text-[0.92rem] font-medium transition-colors",
            active ? "text-ink bg-white ring-1 ring-rule" : "text-body hover:text-ink hover:bg-white/70",
          )}
        >
          {children}
        </Link>
      </NavigationMenu.Link>
    </NavigationMenu.Item>
  );
}

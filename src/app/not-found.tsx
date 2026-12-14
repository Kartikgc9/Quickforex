import Link from "next/link";
import { GuillocheRosette } from "@/components/guilloche";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <GuillocheRosette className="pointer-events-none absolute -right-32 top-1/2 -translate-y-1/2 w-[520px] text-cobalt/15" />
      <div className="wrap relative">
        <p className="kicker mb-5">Page not found</p>
        <h1 className="t-display max-w-[14ch]">This page isn’t on our rate board.</h1>
        <p className="lede mt-5">The link may be old or mistyped. Start from a service below, or ask the desk.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">Go to home</Link>
          <Link href="/services" className="btn btn-ghost">All services</Link>
          <Link href="/contact" className="btn btn-ghost">Contact us</Link>
        </div>
      </div>
    </section>
  );
}

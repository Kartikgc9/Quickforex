import legal from "@/content/legal.json";
import { Crumbs } from "./ui";
import { PolicyContact } from "./blocks";

type Block = { t: "p" | "h"; v: string } | { t: "ul"; v: string[] };
type Doc = { kicker: string; title: string; updated: string; intro: Block[]; sections: { title: string; body: Block[] }[]; disclosure: string | null; metaTitle: string; metaDesc: string };
export type LegalKey = keyof typeof legal;

export const legalDoc = (k: LegalKey) => legal[k] as unknown as Doc;
export const legalMeta = (k: LegalKey) => ({ title: legalDoc(k).metaTitle, description: legalDoc(k).metaDesc });

function Blocks({ items }: { items: Block[] }) {
  return (
    <>
      {items.map((b, i) =>
        b.t === "ul" ? <ul key={i}>{b.v.map((li) => <li key={li}>{li}</li>)}</ul> : b.t === "h" ? <h3 key={i}>{b.v}</h3> : <p key={i}>{b.v}</p>,
      )}
    </>
  );
}

export function LegalPage({ k }: { k: LegalKey }) {
  const d = legalDoc(k);
  return (
    <>
      <section className="bg-white border-b border-rule-2">
        <div className="wrap pt-10 pb-12 md:pt-14 md:pb-14">
          <Crumbs items={[{ name: "Home", href: "/" }, { name: d.title }]} />
          <p className="kicker mb-4">{d.kicker}</p>
          <h1 className="t-1">{d.title}</h1>
          <p className="mt-4 text-sm text-muted">Last updated: {d.updated}</p>
        </div>
      </section>
      <section className="py-14 md:py-20">
        <div className="wrap grid gap-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-32">
              <p className="text-sm font-semibold text-ink mb-3">On this page</p>
              <ol className="space-y-1 text-sm border-l border-rule">
                {d.sections.map((s, i) => (
                  <li key={s.title}><a href={`#section-${i + 1}`} className="block -ml-px border-l-2 border-transparent pl-4 py-1.5 text-muted hover:text-ink hover:border-ink leading-snug">{s.title}</a></li>
                ))}
              </ol>
            </div>
          </nav>
          <article className="prose-legal max-w-[72ch]">
            {d.intro.length > 0 && <div className="text-[1.05rem] text-ink/85"><Blocks items={d.intro} /></div>}
            {d.sections.map((s, i) => (
              <section key={s.title} id={`section-${i + 1}`} className="mt-12 first:mt-6 pt-8 border-t border-rule-2">
                <h2 className="t-3 text-[1.45rem]">{s.title}</h2>
                <Blocks items={s.body} />
              </section>
            ))}
            {d.disclosure && (
              <aside className="mt-12 rounded-2xl bg-marigold-wash p-6 text-[#5c3d06]">
                <p className="!my-0 font-semibold">Important Disclosure</p>
                <p className="!mb-0 !mt-2">{d.disclosure}</p>
              </aside>
            )}
            <PolicyContact />
          </article>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Case } from "@/content/cases";
import { SERVICES } from "@/content/services";
import { href, type Lang } from "@/lib/routes";

export function PageHead({ title, lead, children }: { title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="bg-navy text-cream">
      <div className="wrap py-16 sm:py-24">
        <h1 className="h-page max-w-[17ch] sm:max-w-[20ch]">{title}</h1>
        {lead && <p className="mt-7 max-w-[42rem] text-xl text-cream/85">{lead}</p>}
        {children}
      </div>
    </div>
  );
}

/** Cuadro del logo como viñeta. */
export const Dot = () => <span aria-hidden="true" className="mt-[0.45em] h-3 w-3 shrink-0 rounded-[27%] bg-saffron" />;

export const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">{items.map((i) => <li key={i} className="flex gap-3.5"><Dot /><span>{i}</span></li>)}</ul>
);

export function ServiceList({ lang }: { lang: Lang }) {
  return (
    <ul className="border-t-2 border-navy">
      {SERVICES.map((s) => (
        <li key={s.id} className="border-b border-navy/20">
          <Link href={href(lang, "services", s.id)} className="group grid gap-1 py-5 hover:bg-cream sm:grid-cols-[1.5fr_1fr] sm:items-baseline sm:gap-8 sm:px-4 sm:py-6">
            <span className="font-display text-2xl font-semibold leading-tight tracking-tight">{s.problem[lang]}</span>
            <span className="text-navy-soft underline decoration-transparent decoration-[3px] underline-offset-4 group-hover:text-navy group-hover:decoration-saffron">{s.name[lang]}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CaseShot({ c, lang, priority }: { c: Case; lang: Lang; priority?: boolean }) {
  return c.images.map((im) => (
    <figure key={im.src}>
      <Image src={im.src} width={im.width} height={im.height} alt={im.alt[lang]} priority={priority} sizes="(min-width: 1024px) 640px, 92vw" className="w-full rounded-2xl" />
      <figcaption className="mt-3 text-base opacity-80">{im.caption[lang]}</figcaption>
    </figure>
  ));
}

export function Closing({ lang, title, action, to, external }: { lang: Lang; title: string; action: string; to: string; external?: boolean }) {
  const other = lang === "es" ? "Calcular un rango" : "Get an estimate";
  return (
    <section className="on-light bg-saffron">
      <div className="wrap flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
        <h2 className="h-section max-w-[18ch]">{title}</h2>
        <div className="flex flex-wrap gap-3">
          <a href={to} className="btn-navy" {...(external && { target: "_blank", rel: "noopener" })}>{action}</a>
          <Link href={href(lang, "estimator")} className="btn-line">{other}</Link>
        </div>
      </div>
    </section>
  );
}

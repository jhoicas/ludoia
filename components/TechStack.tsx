import type { Lang } from "@/lib/routes";

const STACK: [Record<Lang, string>, [string, string?][]][] = [
  [{ es: "Interfaces", en: "Front end" }, [["React", "react"], ["Next.js", "nextjs"], ["Vue", "vue"], ["Angular", "angular"]]],
  [{ es: "Servicios", en: "Back end" }, [[".NET", "dotnet"], ["Go", "golang"], ["Python", "python"], ["Node.js", "nodejs"]]],
  [{ es: "Nube", en: "Cloud" }, [["AWS"], ["Azure"], ["Docker", "docker"], ["Kubernetes", "kubernetes"]]],
  [{ es: "Datos", en: "Data" }, [["PostgreSQL", "postgresql"], ["SQL Server", "sql-server"], ["MongoDB", "mongodb"], ["Cosmos DB"], ["IBM Db2", "ibm-db2"], ["Redis", "redis"]]],
  [{ es: "IA", en: "AI" }, [["Claude", "claude"], ["OpenAI", "openai"]]],
];

const COPY = {
  es: { h: "Tecnologías con las que trabajamos", p: "La elección sale de tu caso y de lo que tu equipo pueda mantener después, no de nuestras preferencias." },
  en: { h: "Technologies we work with", p: "The choice comes from your situation and what your team can maintain afterwards, not from our preferences." },
};

export function TechStack({ lang }: { lang: Lang }) {
  return (
    <section className="on-light bg-cream">
      <div className="wrap grid gap-10 py-16 sm:py-24 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div><h2 className="h-section">{COPY[lang].h}</h2><p className="mt-5 max-w-[26rem]">{COPY[lang].p}</p></div>
        <dl className="space-y-7">
          {STACK.map(([name, items]) => (
            <div key={name.es} className="grid gap-3 sm:grid-cols-[7rem_1fr]">
              <dt className="font-display text-xl font-semibold">{name[lang]}</dt>
              <dd className="flex flex-wrap gap-x-6 gap-y-3">
                {items.map(([label, icon]) => (
                  <span key={label} className="inline-flex items-center gap-2">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {icon && <img src={`/icons/tech/${icon}.svg`} alt="" width={20} height={20} loading="lazy" className="h-5 w-5 object-contain" />}{label}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

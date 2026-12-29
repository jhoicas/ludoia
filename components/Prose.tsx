import Link from "next/link";
import type { ReactNode } from "react";

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <Link key={i} href={link[2]} className="link">{link[1]}</Link>;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}

const cells = (line: string) => line.split("|").slice(1, -1).map((c) => c.trim());

/** Markdown reducido para contenido propio: ##, -, 1., |tabla|, **negrita**, [enlace](url). */
export function Prose({ source }: { source: string }) {
  return (
    <div className="max-w-[42rem] space-y-5 text-lg">
      {source.trim().split(/\n\n+/).map((block, i) => {
        const lines = block.split("\n");
        if (block.startsWith("## ")) return <h2 key={i} className="pt-8 text-[1.75rem]">{block.slice(3)}</h2>;
        if (block.startsWith("- "))
          return <ul key={i} className="list-disc space-y-2 pl-5 marker:text-saffron-dark">{lines.map((l) => <li key={l}>{inline(l.slice(2))}</li>)}</ul>;
        if (/^\d\. /.test(block))
          return <ol key={i} className="list-decimal space-y-2 pl-6 marker:font-semibold">{lines.map((l) => <li key={l} className="pl-1">{inline(l.replace(/^\d+\. /, ""))}</li>)}</ol>;
        if (block.startsWith("|")) {
          const [head, ...rows] = lines.map(cells);
          return (
            <div key={i} className="overflow-x-auto" tabIndex={0} role="region" aria-label={head.filter(Boolean).join(", ")}>
              <table className="w-full min-w-[34rem] border-collapse text-left text-base">
                <thead><tr className="border-b-2 border-navy">{head.map((c, j) => c ? <th key={j} scope="col" className="py-2 pr-5 font-semibold">{c}</th> : <td key={j} />)}</tr></thead>
                <tbody>{rows.map((r) => <tr key={r[0]} className="border-b border-navy/15 align-top">{r.map((c, j) => j === 0 ? <th key={j} scope="row" className="py-3 pr-5 font-semibold">{c}</th> : <td key={j} className="py-3 pr-5">{c}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        }
        return <p key={i}>{inline(block)}</p>;
      })}
    </div>
  );
}

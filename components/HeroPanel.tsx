"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/routes";

// Posiciones del arco del logo, a escala, sobre la esquina inferior izquierda del panel.
const ARC = [["0.5rem", "13.5rem", "0deg"], ["1rem", "18.2rem", "45deg"], ["4.9rem", "20.6rem", "22deg"], ["9.6rem", "19.7rem", "0deg"]];

function Squares() {
  return ARC.map(([x, y, r], i) => (
    <span key={i} className="sq" style={{ "--ax": x, "--ay": y, "--ar": r, "--ty": `${4.75 + i * 4}rem`, transitionDelay: `${i * 130}ms` } as React.CSSProperties} />
  ));
}

function Toggle({ label, options, value, onChange }: { label: string; options: [string, string]; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <div role="group" aria-label={label} className="mt-5 flex w-fit rounded-xl bg-navy-deep p-1 text-sm font-semibold">
      {options.map((o, i) => (
        <button key={o} type="button" aria-pressed={value === (i === 1)} onClick={() => onChange(i === 1)}
          className="min-h-[2.75rem] whitespace-nowrap rounded-lg px-2.5 text-cream sm:px-4 aria-pressed:bg-cream aria-pressed:text-navy">
          {o}
        </button>
      ))}
    </div>
  );
}

function useSettle() {
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setSettled(true), still ? 0 : 1600);
    return () => clearTimeout(t);
  }, []);
  return [settled, setSettled] as const;
}

const ROWS = [
  [["1042", "FERRETERIA EL SOL", "########", "preguntar a Marta"], ["1042", "Ferretería El Sol", "12 mar", "Despachado"]],
  [["1042 (2)", "ferreteria el sol", "45728", "??"], ["1043", "Textiles Ruiz", "14 mar", "En bodega"]],
  [["#REF!", "Textiles Ruiz", "########", "ya salió, creo"], ["1044", "Café La Loma", "14 mar", "Por facturar"]],
  [["1044", "cafe loma", "el viernes", "#N/A"], ["1045", "Dental Norte", "15 mar", "Confirmado"]],
];

function Sheet() {
  const [settled, setSettled] = useSettle();
  return (
    <div>
      <div className={`relative ${settled ? "settled" : ""}`} aria-hidden="true">
        <Squares />
        <div className="relative overflow-hidden rounded-2xl bg-cream-light text-navy">
          <div className="swap grid h-[2.75rem] items-center border-b border-navy/15 bg-cream px-5 text-sm font-semibold">
            <span>pedidos_FINAL_v3 (2).xlsx</span>
            <span>Pedidos de hoy</span>
          </div>
          {ROWS.map(([before, after], i) => (
            <div key={i} className="grid h-16 grid-cols-[3.5rem_1.3fr_1fr] items-center border-b border-navy/15 text-[0.95rem] last:border-0 sm:grid-cols-[3.5rem_4.5rem_1.4fr_5.5rem_1.2fr]">
              <span className="swap grid h-full place-items-center border-r border-navy/15 text-sm text-navy-soft"><span>{i + 2}</span><span /></span>
              {[0, 1, 2, 3].map((c) => (
                <span key={c} className={`swap grid h-full items-center overflow-hidden whitespace-nowrap border-r border-navy/15 px-3 last:border-0 ${c === 0 || c === 2 ? "max-sm:hidden" : ""} ${settled ? "border-transparent" : ""}`}>
                  <span className={/^#/.test(before[c]) ? "text-[#A3260F]" : ""} style={{ transitionDelay: `${i * 130 + 450}ms` }}>{before[c]}</span>
                  <span className={c === 3 || c === 1 ? "font-semibold" : ""} style={{ transitionDelay: `${i * 130 + 600}ms` }}>{after[c]}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="relative z-10 pl-[10.5rem] sm:pl-52">
        <Toggle label="Comparar" options={["En Excel", "En tu sistema"]} value={settled} onChange={setSettled} />
        <p className="mt-2 text-sm text-cream/75">Ejemplo ilustrativo</p>
      </div>
    </div>
  );
}

// Diferencia entre la hora de Bogotá y la hora local: [invierno, verano] del hemisferio norte.
export const CITIES: [string, [number, number]][] = [
  ["New York", [0, -1]], ["Chicago", [1, 0]], ["San Francisco", [3, 2]], ["London", [-5, -6]],
];
const OUR_DAY = [8, 17];
const CLIENT_HOURS = [9, 10, 11, 12, 13, 14, 15, 16];
export const overlaps = (hour: number, offset: number) => hour + offset >= OUR_DAY[0] && hour + offset < OUR_DAY[1];

function Overlap() {
  const [settled] = useSettle();
  const [summer, setSummer] = useState(false);
  return (
    <div>
      <div className={`relative ${settled ? "settled" : ""}`}>
        <Squares />
        <table className="relative block overflow-hidden rounded-2xl bg-cream-light text-navy">
          <caption className="sr-only">Working hours we share with a 9 to 5 day in each city</caption>
          <thead className="block border-b border-navy/15 bg-cream text-sm">
            <tr className="grid h-[2.75rem] grid-cols-[3.5rem_7.5rem_1fr_3rem] items-center max-sm:grid-cols-[3rem_6.4rem_1fr_2.75rem]">
              <td />
              <th scope="col" className="text-left font-semibold">Your city</th>
              <th scope="col" className="flex justify-between font-semibold"><span>9 am</span><span>5 pm</span></th>
              <th scope="col" className="text-right pr-3 font-semibold"><span className="sr-only">Shared hours</span></th>
            </tr>
          </thead>
          <tbody className="block">
            {CITIES.map(([city, off], i) => {
              const on = CLIENT_HOURS.map((h) => overlaps(h, off[summer ? 1 : 0]));
              return (
                <tr key={city} className="grid h-16 grid-cols-[3.5rem_7.5rem_1fr_3rem] items-center border-b border-navy/15 last:border-0 max-sm:grid-cols-[3rem_6.4rem_1fr_2.75rem]">
                  <td />
                  <th scope="row" className="text-left text-[0.95rem] font-semibold">{city}</th>
                  <td className="flex gap-[3px]" aria-hidden="true">
                    {on.map((o, j) => (
                      <span key={j} className={`h-7 flex-1 rounded-md transition-colors duration-300 ${o && settled ? "bg-navy" : "bg-navy/10"}`} style={{ transitionDelay: `${settled ? i * 130 + 400 + j * 25 : 0}ms` }} />
                    ))}
                  </td>
                  <td className="pr-3 text-right font-semibold tabular-nums">{on.filter(Boolean).length} h</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="relative z-10 pl-[10.5rem] sm:pl-52">
        <Toggle label="Season" options={["Winter", "Summer"]} value={summer} onChange={setSummer} />
        <p className="mt-2 text-sm text-cream/75">Our day: 8 am to 5 pm, UTC-5</p>
      </div>
    </div>
  );
}

export const HeroPanel = ({ lang }: { lang: Lang }) => (lang === "es" ? <Sheet /> : <Overlap />);

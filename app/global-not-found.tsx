import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { display, text } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = { title: "404 | Ludoia", robots: { index: false } };

export default function NotFound() {
  return (
    <html lang="es" className={`${display.variable} ${text.variable}`}>
      <body className="!bg-navy !text-cream">
        <main className="wrap flex min-h-screen flex-col justify-center gap-10 py-16">
          <Logo className="h-24 self-start" accent />
          <h1 className="h-page">Esta página no existe.<br /><span lang="en">This page doesn’t exist.</span></h1>
          <p className="flex flex-wrap gap-3"><a href="/es" className="btn-accent">Ir al inicio</a><a href="/en" lang="en" className="btn-line">Go to the home page</a></p>
        </main>
      </body>
    </html>
  );
}

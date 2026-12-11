import Link from "next/link";
import { site } from "@/lib/site";

/**
 * Kontaktní pruh na konci podstránky. Jeden řádek, žádná další sekce s nadpisem.
 * Otázka se mění podle stránky, aby to nebyl desetkrát stejný blok.
 */
export function ContactStrip({ question }: { question: string }) {
  return (
    // Jediná tmavá plocha pod hero, ocelová modř z palety Řemesla.
    <section className="on-dark bg-steel text-white">
      <div className="shell flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between lg:py-16">
        <p className="max-w-[46ch] text-base leading-relaxed text-white/85 sm:text-[18px]">
          {question}{" "}
          <Link
            href="/kontakt"
            className="text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
          >
            Nebo napište
          </Link>
          .
        </p>
        <a
          href={site.phoneHref}
          className="press font-mono text-[2.5rem] leading-none tracking-[-0.02em] text-white hover:text-white/80 sm:text-[3.5rem]"
        >
          {site.phone}
        </a>
      </div>
    </section>
  );
}

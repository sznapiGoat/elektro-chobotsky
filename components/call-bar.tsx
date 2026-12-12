"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Spodní lišta na telefonu: zavolat, nebo napsat. Na desktopu není.
 * Na domovské stránce vyjede až pod hero, kde je telefon už vidět.
 */
export function CallBar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [past, setPast] = React.useState(false);

  React.useEffect(() => {
    if (!onHome) return;
    const update = () => setPast(window.scrollY > window.innerHeight * 0.6);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [onHome]);

  const shown = !onHome || past;

  return (
    <aside
      aria-label="Rychlý kontakt"
      aria-hidden={!shown}
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 backdrop-blur-[2px] transition-transform duration-200 ease-out motion-reduce:transition-none lg:hidden",
        shown ? "translate-y-0" : "pointer-events-none translate-y-full"
      )}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="shell grid grid-cols-[1fr_auto] gap-2 py-2">
        <a
          href={site.phoneHref}
          tabIndex={shown ? undefined : -1}
          className="press flex h-12 items-center justify-center gap-3 border border-signal bg-signal text-white hover:border-signal-hover hover:bg-signal-hover"
        >
          <span className="text-[14px] font-medium">Zavolat</span>
          <span className="font-mono text-[16px]">{site.phone}</span>
        </a>
        <Link
          href="/kontakt#poptavka"
          tabIndex={shown ? undefined : -1}
          className="press flex h-12 items-center justify-center border border-line-strong px-5 text-[14px] font-medium text-ink hover:border-ink"
        >
          Napsat
        </Link>
      </div>
    </aside>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MAIN_NAV, type NavItem } from "@/lib/navigation";
import MobileMenu from "./MobileMenu";

function isCurrent(item: NavItem, pathname: string): boolean {
  if (item.children) return item.children.some((child) => pathname === child.href || pathname.startsWith(`${child.href}/`));
  const route = item.href.split("#")[0] || "/";
  return route === "/" ? pathname === "/" : pathname === route || pathname.startsWith(`${route}/`);
}

const linkClass = (active: boolean) => `text-sm transition-colors hover:text-white ${active ? "text-primary" : "text-white/75"}`;

function PlainItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const active = isCurrent(item, pathname);
  return (
    <li>
      <Link href={item.href} className={linkClass(active)} aria-current={active ? "page" : undefined}>{item.name}</Link>
    </li>
  );
}

/** Služby s podnabídkou: otevře se najetím myši nebo fokusem, zavře Escape i odchodem fokusu. */
function ServicesItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const onBlur = (event: React.FocusEvent) => {
    if (!ref.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <li ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={onBlur}>
      <Link href={item.href} className={linkClass(isCurrent(item, pathname))}>{item.name}</Link>
      {open && (
        <ul className="absolute left-0 top-full w-72 border border-white/10 bg-[#0b0c0e] py-2">
          {item.children?.map((child) => (
            <li key={child.href}>
              <Link href={child.href} className={`block px-4 py-2 text-sm hover:bg-white/5 hover:text-white ${pathname.startsWith(child.href) ? "text-primary" : "text-white/80"}`} aria-current={pathname === child.href ? "page" : undefined}>
                {child.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0b0c0e]">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-lg font-bold text-primary" aria-label="Petr Vurm – úvod">Petr Vurm</Link>
        <nav className="hidden lg:block" aria-label="Hlavní navigace">
          <ul className="flex items-center gap-5">
            {MAIN_NAV.map((item) =>
              item.children
                ? <ServicesItem key={item.href} item={item} pathname={pathname} />
                : <PlainItem key={item.href} item={item} pathname={pathname} />,
            )}
          </ul>
        </nav>
        <MobileMenu items={MAIN_NAV} />
      </div>
    </header>
  );
}

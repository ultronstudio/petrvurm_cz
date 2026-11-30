"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MAIN_NAV, type NavItem } from "@/lib/navigation";
import MobileMenu from "./MobileMenu";

function routeOf(href: string): string {
  return href.split("#")[0] || "/";
}

export default function Navbar() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const servicesRef = useRef<HTMLLIElement>(null);

  // Podnabídka Služeb se zavře klávesou Escape i po přechodu na jinou stránku.
  useEffect(() => setServicesOpen(false), [pathname]);
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setServicesOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const isCurrent = (item: NavItem): boolean => {
    if (item.children) return item.children.some((child) => pathname === child.href || pathname.startsWith(`${child.href}/`));
    const route = routeOf(item.href);
    return route === "/" ? pathname === "/" : pathname === route || pathname.startsWith(`${route}/`);
  };

  const linkClass = (active: boolean) => `text-sm transition-colors hover:text-white ${active ? "text-primary" : "text-white/75"}`;

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0b0c0e]">
      <div className="container mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <Link href="/" className="text-lg font-bold text-primary" aria-label="Petr Vurm – úvod">Petr Vurm</Link>
        <nav className="hidden lg:block" aria-label="Hlavní navigace">
          <ul className="flex items-center gap-5">
            {MAIN_NAV.map((item) => (
              <li
                key={item.href}
                ref={item.children ? servicesRef : undefined}
                className="relative"
                onMouseEnter={item.children ? () => setServicesOpen(true) : undefined}
                onMouseLeave={item.children ? () => setServicesOpen(false) : undefined}
                onFocus={item.children ? () => setServicesOpen(true) : undefined}
                onBlur={item.children ? (event) => { if (!servicesRef.current?.contains(event.relatedTarget as Node | null)) setServicesOpen(false); } : undefined}
              >
                <Link href={item.href} className={linkClass(isCurrent(item))} aria-current={!item.children && isCurrent(item) ? "page" : undefined}>
                  {item.name}
                </Link>
                {item.children && servicesOpen && (
                  <ul className="absolute left-0 top-full w-72 border border-white/10 bg-[#0b0c0e] py-2">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link href={child.href} className={`block px-4 py-2 text-sm hover:bg-white/5 hover:text-white ${pathname.startsWith(child.href) ? "text-primary" : "text-white/80"}`} aria-current={pathname === child.href ? "page" : undefined}>
                          {child.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu items={MAIN_NAV} />
      </div>
    </header>
  );
}

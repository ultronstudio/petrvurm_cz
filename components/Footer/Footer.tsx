import Link from "next/link";
import { IDENTITY, SOCIAL_LINKS, mailto } from "@/lib/identity";
import { LEGAL_NAV, MAIN_NAV, SERVICE_PAGES } from "@/lib/navigation";

const webLinks = MAIN_NAV.filter((item) => !item.children && item.href !== "/");

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0b0c0e]">
      <div className="container mx-auto max-w-6xl px-4 py-9 md:px-6">
        <div className="grid gap-8 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="text-lg font-bold text-primary" aria-label="Petr Vurm – úvod">{IDENTITY.name}</Link>
            <p className="mt-2 text-white/60">{IDENTITY.jobTitle}, {IDENTITY.location}.</p>
          </div>
          <nav aria-label="Služby v patičce">
            <h2 className="font-semibold text-white">Služby</h2>
            <ul className="mt-3 space-y-2">
              {SERVICE_PAGES.map((item) => <li key={item.href}><Link href={item.href} className="text-white/60 hover:text-white">{item.name}</Link></li>)}
            </ul>
          </nav>
          <nav aria-label="Web v patičce">
            <h2 className="font-semibold text-white">Web</h2>
            <ul className="mt-3 space-y-2">
              {webLinks.map((item) => <li key={item.href}><Link href={item.href} className="text-white/60 hover:text-white">{item.name}</Link></li>)}
              {LEGAL_NAV.map((item) => <li key={item.href}><Link href={item.href} className="text-white/60 hover:text-white">{item.name}</Link></li>)}
            </ul>
          </nav>
          <div>
            <h2 className="font-semibold text-white">Kontakt</h2>
            <p className="mt-3"><a className="text-primary hover:underline" href={mailto()}>{IDENTITY.email}</a></p>
            <ul className="mt-3 space-y-2">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white">{link.name}</a></li>
              ))}
            </ul>
            <p className="mt-3 text-white/50">IČ: {IDENTITY.ico}</p>
          </div>
        </div>
        <p className="mt-8 border-t border-white/10 pt-5 text-xs text-white/50">
          © {year} {IDENTITY.name} · <Link href="/sitemap.xml" className="hover:text-white">Mapa webu</Link>
        </p>
      </div>
    </footer>
  );
}

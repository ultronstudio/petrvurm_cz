import JsonLd from '@/components/Ui/JsonLd';
import { pageGraph, pageMetadata } from '@/lib/seo';

const description = 'Informace o zpracování osobních údajů na webu petrvurm.cz.';
const name = 'Zásady ochrany osobních údajů';
const path = '/gdpr';

export const metadata = pageMetadata({ title: name, description, path });

const jsonLd = pageGraph({
  path,
  name,
  description,
  crumbs: [{ name, path }],
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return <><JsonLd data={jsonLd} />{children}</>;
}

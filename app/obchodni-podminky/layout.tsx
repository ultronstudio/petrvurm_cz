import JsonLd from '@/components/Ui/JsonLd';
import { pageGraph, pageMetadata } from '@/lib/seo';

const description = 'Obchodní podmínky pro poskytování vývoje webů, softwaru a souvisejících IT služeb.';
const name = 'Obchodní podmínky';
const path = '/obchodni-podminky';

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

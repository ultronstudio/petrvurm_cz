"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export type TabProject = {
  slug: string;
  title: string;
  description: string;
  status: string;
  technologies: string[];
  previewImage: string;
};

export type TabGroup = { id: string; title: string; label: string; projects: TabProject[] };

/** Přepínání skupin projektů v záložkách. Všechny panely jsou v HTML (kvůli vyhledávačům), neaktivní jsou skryté. */
export default function ProjectTabs({ groups }: { groups: TabGroup[] }) {
  const [active, setActive] = useState(groups[0]?.id ?? "");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const fromHash = window.location.hash.slice(1);
    if (groups.some((group) => group.id === fromHash)) setActive(fromHash);
  }, [groups]);

  const select = (id: string, focus = false) => {
    setActive(id);
    window.history.replaceState(null, "", `#${id}`);
    if (focus) tabRefs.current[id]?.focus();
  };

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const last = groups.length - 1;
    const target = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    select(groups[target].id, true);
  };

  return (
    <div className="mt-8">
      <div role="tablist" aria-label="Kategorie projektů" className="flex overflow-x-auto border-b border-white/20">
        {groups.map((group, index) => {
          const selected = group.id === active;
          return (
            <button
              key={group.id}
              ref={(node) => { tabRefs.current[group.id] = node; }}
              role="tab"
              id={`tab-${group.id}`}
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${group.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(group.id)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={`-mb-px shrink-0 whitespace-nowrap rounded-t-md border px-4 py-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
                selected ? "border-white/20 border-b-[#111113] bg-[#111113] text-primary" : "border-transparent text-white/70 hover:border-white/10 hover:text-white"
              }`}
            >
              {group.label} <span className="text-white/40">({group.projects.length})</span>
            </button>
          );
        })}
      </div>

      {groups.map((group) => (
        <section key={group.id} role="tabpanel" id={`panel-${group.id}`} aria-labelledby={`tab-${group.id}`} hidden={group.id !== active} className="pt-6">
          <h2 className="text-2xl font-bold">{group.title}</h2>
          <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
            {group.projects.map((project) => (
              <li key={project.slug} className="flex gap-4 py-5">
                {project.previewImage && (
                  <Link href={`/projekty/${project.slug}`} className="hidden shrink-0 sm:block" tabIndex={-1} aria-hidden="true">
                    <Image src={project.previewImage} alt="" width={160} height={100} className="aspect-[8/5] w-40 rounded-md border border-white/10 object-cover" sizes="160px" />
                  </Link>
                )}
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold">
                    <Link href={`/projekty/${project.slug}`} className="hover:text-primary">{project.title}</Link>
                  </h3>
                  <p className="mt-1 leading-6 text-white/70">{project.description}</p>
                  {project.status && <p className="mt-1 text-sm text-white/50">Stav: {project.status}</p>}
                  {project.technologies.length > 0 && <p className="text-sm text-white/50">Technologie: {project.technologies.join(", ")}</p>}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

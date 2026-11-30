"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import type { NavItem } from "@/lib/navigation";

export default function MobileMenu({ items }: { items: readonly NavItem[] }) {
  const pathname = usePathname();
  const current = (href: string) => (pathname === href.split("#")[0] ? "page" : undefined);

  return (
    <Dialog.Root>
      <Dialog.Trigger className="rounded-md border border-white/20 px-3 py-1.5 text-sm text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary lg:hidden">
        Menu
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-black/70" />
        <Dialog.Content aria-describedby={undefined} className="fixed right-0 top-0 z-[70] h-full w-[86%] max-w-[380px] overflow-y-auto border-l border-white/10 bg-[#0b0c0e] p-6 text-white">
          <Dialog.Title className="sr-only">Hlavní menu</Dialog.Title>
          <Dialog.Close className="rounded-md px-2 py-1 text-sm text-white/70 hover:text-white">Zavřít</Dialog.Close>
          <nav aria-label="Mobilní menu">
            <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
              {items.map((item) => (
                <li key={item.href}>
                  <Dialog.Close asChild>
                    <Link href={item.href} prefetch={false} aria-current={current(item.href)} className="block py-3 text-lg font-medium text-white/90">{item.name}</Link>
                  </Dialog.Close>
                  {item.children && (
                    <ul className="pb-3 pl-4">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Dialog.Close asChild>
                            <Link href={child.href} prefetch={false} aria-current={current(child.href)} className="block py-2 text-base text-white/70">{child.name}</Link>
                          </Dialog.Close>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

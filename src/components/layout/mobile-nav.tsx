"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import {
  DrawerContent,
  DrawerClose,
  DrawerRoot,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { IconButton } from "@/components/ui/icon-button";
import { Button } from "@/components/ui/button";

export function MobileNav({
  items,
  ctaHref,
  labels,
}: {
  items: ReadonlyArray<{ href: string; label: string }>;
  /** Already locale-prefixed by the caller. */
  ctaHref: string;
  labels: { open: string; menu: string; close: string; cta: string };
}) {
  const reduced = useReducedMotion();

  return (
    <DrawerRoot>
      <DrawerTrigger asChild>
        <IconButton label={labels.open} variant="ghost">
          <Menu aria-hidden="true" />
        </IconButton>
      </DrawerTrigger>

      {/* Opens from the inline-end edge: right in LTR, left in RTL. */}
      <DrawerContent side="end" title={labels.menu} closeLabel={labels.close}>
        <nav>
          <ul className="flex flex-col">
            {items.map(({ href, label }, i) => (
              <motion.li
                key={href}
                initial={reduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0.15 : 0.5,
                  // Items arrive in reading order, which in RTL is still
                  // top-to-bottom — the stagger follows the list, not the axis.
                  delay: reduced ? 0 : 0.06 + i * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <DrawerClose asChild>
                  <Link
                    href={href}
                    className="group flex items-center justify-between border-b border-border-subtle py-4 text-lg text-text-muted transition-colors duration-(--duration-fast) hover:text-accent-premium"
                  >
                    {label}
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-accent-premium transition-[width] duration-(--duration-normal) ease-(--ease-out-expo) group-hover:w-8"
                    />
                  </Link>
                </DrawerClose>
              </motion.li>
            ))}
          </ul>
        </nav>

        <Button asChild size="lg" className="mt-8 w-full">
          <Link href={ctaHref}>{labels.cta}</Link>
        </Button>
      </DrawerContent>
    </DrawerRoot>
  );
}

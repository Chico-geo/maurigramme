"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Briefcase,
  Image as ImageIcon,
  Package,
  ShoppingCart,
  Users,
  Inbox,
  Quote,
  HelpCircle,
  Mail,
  Settings,
} from "lucide-react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cn } from "@/lib/cn";

const items = [
  { key: "dashboard", href: "", icon: LayoutDashboard },
  { key: "services", href: "/services", icon: Briefcase },
  { key: "portfolio", href: "/portfolio", icon: ImageIcon },
  { key: "software", href: "/software", icon: Package },
  { key: "orders", href: "/orders", icon: ShoppingCart },
  { key: "customers", href: "/customers", icon: Users },
  { key: "requests", href: "/requests", icon: Inbox },
  { key: "testimonials", href: "/testimonials", icon: Quote },
  { key: "faq", href: "/faq", icon: HelpCircle },
  { key: "messages", href: "/messages", icon: Mail },
  { key: "settings", href: "/settings", icon: Settings },
] as const satisfies ReadonlyArray<{
  key: keyof Dictionary["admin"]["nav"];
  href: string;
  icon: typeof LayoutDashboard;
}>;

export function AdminSidebar({
  locale,
  dict,
}: {
  locale: Locale;
  dict: Dictionary;
}) {
  const activePath = usePathname();
  const base = `/${locale}/admin`;

  return (
    <nav aria-label={dict.admin.title} className="flex flex-col gap-1 p-4">
      {items.map(({ key, href, icon: Icon }) => {
        const target = `${base}${href}`;
        const active =
          href === "" ? activePath === base : activePath.startsWith(target);

        return (
          <Link
            key={key}
            href={target}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors duration-(--duration-fast)",
              "pointer-coarse:py-3.5",
              active
                ? "bg-accent-premium/12 text-accent-premium-bright"
                : "text-text-muted hover:bg-surface-inset hover:text-text-primary",
            )}
          >
            <Icon aria-hidden="true" className="size-4.5 shrink-0" />
            {dict.admin.nav[key]}
          </Link>
        );
      })}
    </nav>
  );
}

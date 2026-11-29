"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const ITEMS = [
  { href: "/admin", label: "Dashboard", d: "M4 13h6V4H4zM14 20h6V11h-6zM4 20h6v-4H4zM14 7h6V4h-6z" },
  { href: "/admin/users", label: "Users", d: "M16 20v-1.5a3.5 3.5 0 00-3.5-3.5h-5A3.5 3.5 0 004 18.5V20M10 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM20 20v-1.5a3.5 3.5 0 00-2.5-3.35M15.5 4.2a3.5 3.5 0 010 6.6" },
  { href: "/admin/payments", label: "Payments", d: "M3 7h18v10H3zM3 11h18M7 15h3" },
  { href: "/admin/plans", label: "Plans & prices", d: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.3 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z" },
  { href: "/admin/notify", label: "Notifications", d: "M18 16v-5a6 6 0 10-12 0v5l-2 2h16zM10 20a2 2 0 004 0" },
  { href: "/admin/apps", label: "Recommended apps", d: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM15.5 13v7M12 16.5h7" },
] as const;

export function AdminNav() {
  const path = usePathname();
  return (
    <nav aria-label="Admin">
      {ITEMS.map((i) => {
        const active = i.href === "/admin" ? path === "/admin" : path.startsWith(i.href);
        return (
          <Link key={i.href} href={i.href} className={active ? "active" : undefined} aria-current={active ? "page" : undefined}>
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" {...stroke}><path d={i.d} /></svg>
            {i.label}
          </Link>
        );
      })}
    </nav>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Grid2x2, Home, Phone } from "lucide-react";
import { useQuote } from "./QuoteContext";

export function MobileQuickBar() {
  const pathname = usePathname();
  const { totalCount } = useQuote();

  const items = [
    { href: "/", label: "Home", icon: Home, active: pathname === "/" },
    { href: "/products", label: "Products", icon: Grid2x2, active: pathname.startsWith("/products") },
    {
      href: "/quote",
      label: "Quote",
      icon: FileText,
      active: pathname.startsWith("/quote"),
      badge: totalCount,
    },
    { href: "/contact", label: "Contact", icon: Phone, active: pathname.startsWith("/contact") },
  ];

  return (
    <nav
      aria-label="Quick mobile navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E7DDD0] safe-bottom shadow-[0_-8px_24px_-12px_rgba(59,40,22,0.12)]"
    >
      <div className="grid grid-cols-4 px-2 pt-1.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-0.5 min-h-[48px] rounded-xl transition-colors ${
                item.active ? "text-[#9A6324]" : "text-[#665B50]"
              }`}
            >
              <div className="relative">
                <Icon className="w-[19px] h-[19px]" strokeWidth={item.active ? 2.2 : 1.75} />
                {typeof item.badge === "number" && item.badge > 0 ? (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#9A6324] text-white text-[10px] font-semibold flex items-center justify-center">
                    {item.badge}
                  </span>
                ) : null}
              </div>
              <span className={`text-[10.5px] ${item.active ? "font-semibold" : "font-medium"}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

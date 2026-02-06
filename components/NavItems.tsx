"use client";

import { NAV_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
// import SearchCommand from "@/components/SearchCommand";

export default function NavItems() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";

    return pathname.startsWith(path);
  };

  console.log("isActive", isActive(pathname));

  return (
    <ul className="flex flex-col sm:flex-row p-2 gap-3 sm:gap-10 font-medium">
      {NAV_ITEMS.map(({ href, label }) => {
        if (href === "/search")
          return (
            <li key="search-trigger">
              <Link
                href={href}
                className={cn(
                  `dark:hover:text-yellow-500 hover:text-yellow-600 transition-colors`,
                  isActive(href) ? "text-blue-600" : ""
                )}
              >
                {label}
              </Link>
              {/* <SearchCommand
                renderAs="text"
                label="Search"
                initialStocks={initialStocks}
              /> */}
            </li>
          );

        return (
          <li key={href}>
            <Link
              href={href}
              className={cn(
                `dark:hover:text-yellow-500 hover:text-yellow-600 transition-colors`,
                isActive(href) ? "dark:text-gray-100 text-gray-900" : ""
              )}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

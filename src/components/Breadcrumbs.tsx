import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { generateBreadcrumbSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const schemaItems = [
    { name: "Home", url: "/" },
    ...items,
  ];

  const schema = generateBreadcrumbSchema(schemaItems);

  return (
    <>
      <JsonLd schema={schema} />
      <nav aria-label="Breadcrumb" className="py-3 px-4 bg-slate-50 border-b border-slate-100 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex items-center flex-wrap gap-1.5">
          <Link
            href="/"
            className="flex items-center gap-1 text-slate-600 hover:text-blue-600 transition-colors"
          >
            <Home className="w-3.5 h-3.5 text-slate-400" />
            <span>Home</span>
          </Link>

          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <React.Fragment key={item.url}>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                {isLast ? (
                  <span className="font-semibold text-slate-800 truncate" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.url}
                    className="text-slate-600 hover:text-blue-600 transition-colors truncate"
                  >
                    {item.name}
                  </Link>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </nav>
    </>
  );
}

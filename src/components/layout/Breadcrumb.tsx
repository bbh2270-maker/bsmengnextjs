import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { getBreadcrumbSchema } from '@/lib/schemas';

type BreadcrumbItem = {
  name: string;
  url: string;
};

type BreadcrumbProps = {
  items: BreadcrumbItem[];
};

export default function Breadcrumb({ items }: BreadcrumbProps) {
  const allItems = [{ name: 'Home', url: '/' }, ...items];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getBreadcrumbSchema(allItems)),
        }}
      />
      <nav aria-label="Breadcrumb" className="container-custom py-4">
        <ol className="flex items-center flex-wrap gap-1 text-sm" role="list">
          {allItems.map((item, index) => (
            <li key={item.url} className="flex items-center gap-1">
              {index > 0 && (
                <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" aria-hidden="true" />
              )}
              {index === allItems.length - 1 ? (
                <span className="text-gray-600 font-medium" aria-current="page">
                  {index === 0 && <Home className="w-3.5 h-3.5 inline mr-1" aria-hidden="true" />}
                  {item.name}
                </span>
              ) : (
                <Link href={item.url} className="text-accent hover:text-accent-hover transition-colors">
                  {index === 0 && <Home className="w-3.5 h-3.5 inline mr-1" aria-hidden="true" />}
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

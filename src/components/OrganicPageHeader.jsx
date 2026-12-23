import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function OrganicPageHeader({
  title,
  subtitle,
  badge,
  breadcrumbs = [],
}) {
  return (
    <section className="border-b border-[#14683B]/12 bg-[#EAF4DE]/65">
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 sm:py-10 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#14683B]"
          >
            <Link to="/" className="hover:underline">
              Beranda
            </Link>
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                {crumb.to && index < breadcrumbs.length - 1 ? (
                  <Link to={crumb.to} className="hover:underline">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#1F2A24]/75">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        {badge && (
          <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#14683B]">
            {badge}
          </p>
        )}

        <div className="flex items-center gap-3">
          <span className="h-6 w-1 shrink-0 rounded-full bg-[#F2B81F]" aria-hidden="true" />
          <h1 className="text-2xl font-extrabold tracking-tight text-[#0B3D24] sm:text-3xl lg:text-4xl">
            {title}
          </h1>
        </div>

        {subtitle && (
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#1F2A24]/80 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

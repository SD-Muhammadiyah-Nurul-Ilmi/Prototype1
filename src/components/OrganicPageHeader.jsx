import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function OrganicPageHeader({
  title,
  subtitle,
  badge,
  breadcrumbs = [],
}) {
  return (
    <section className="relative overflow-hidden bg-[#D9EFC2]/55 border-b border-[#14683B]/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#2E9E5B]/12 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -bottom-24 h-52 w-52 rounded-full bg-[#F2B81F]/16 blur-2xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 py-10 sm:px-6 sm:py-12 lg:px-8">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs font-semibold text-[#14683B]">
            <Link to="/" className="hover:underline">
              Beranda
            </Link>
            {breadcrumbs.map((crumb, index) => (
              <span key={crumb.label} className="inline-flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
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
          <span className="mb-3 inline-flex items-center rounded-full bg-[#F2B81F]/30 px-3.5 py-1 text-xs font-bold text-[#0B3D24]">
            {badge}
          </span>
        )}

        <h1 className="text-2xl font-extrabold tracking-tight text-[#0B3D24] sm:text-3xl lg:text-4xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#1F2A24]/80 sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}

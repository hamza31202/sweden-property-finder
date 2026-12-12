import Link from "next/link";

/** Breadcrumb trail: items = [{ label, href? }] — last item is current page. */
export function Breadcrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <ol>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`}>
              {item.href && !isLast ? (
                <Link href={item.href}>{item.label}</Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined}>{item.label}</span>
              )}
              {!isLast ? <span aria-hidden="true" className="breadcrumb-sep">›</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/** Consistent inner-page hero band with breadcrumb, title and lede. */
export default function PageHero({ eyebrow, title, lede, breadcrumbs }) {
  return (
    <section className="page-hero">
      <div className="container">
        {breadcrumbs ? <Breadcrumbs items={breadcrumbs} /> : null}
        {eyebrow ? <p className="hero-eyebrow">{eyebrow}</p> : null}
        <h1>{title}</h1>
        {lede ? <p className="page-hero-lede">{lede}</p> : null}
      </div>
    </section>
  );
}

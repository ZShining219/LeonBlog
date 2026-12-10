import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeader({
  id,
  title,
  href,
  action,
}: {
  id?: string;
  title: string;
  href?: string;
  action?: string;
}) {
  return (
    <div className="section-header" data-reveal>
      <h2 id={id}>{title}</h2>
      {href && action && (
        <Link href={href} className="arrow-link">
          {action}
          <ArrowRight size={16} strokeWidth={1.75} aria-hidden />
        </Link>
      )}
    </div>
  );
}

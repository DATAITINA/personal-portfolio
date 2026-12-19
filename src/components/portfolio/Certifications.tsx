import { ArrowUpRight } from "lucide-react";
import { CERTIFICATIONS } from "@/data/portfolio";

export function Certifications() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {CERTIFICATIONS.map((certificate) => (
        <article
          key={certificate.name}
          className="rounded-xl border border-border bg-card p-5 sm:p-6"
        >
          <p className="font-mono text-xs text-muted-foreground">{certificate.date}</p>
          <h3 className="mt-3 text-lg font-semibold tracking-tight">{certificate.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            {certificate.issuer}
            {certificate.detail && ` · ${certificate.detail}`}
          </p>
          {certificate.href && (
            <a
              href={certificate.href}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium link-underline"
            >
              Verify certificate
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

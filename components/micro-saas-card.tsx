import { ExternalLink } from "lucide-react"
import type { NotionProduct } from "@/lib/notion"

interface MicroSaasCardProps {
  product: NotionProduct
}

export function MicroSaasCard({ product }: MicroSaasCardProps) {
  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-brand/50 hover:shadow-lg">
      <div>
        <div className="mb-3 flex items-start justify-between gap-3">
          {product.price ? (
            <span className="inline-flex shrink-0 items-center rounded-full border border-brand/25 bg-brand/10 px-3 py-1 text-xs font-bold tracking-wide text-brand">
              {product.price}
            </span>
          ) : (
            <span className="inline-flex shrink-0 items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-muted-foreground">
              Micro-SaaS
            </span>
          )}
        </div>

        <h3 className="mb-3 text-lg font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-brand">
          {product.name}
        </h3>

        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {product.description || "ニッチな業務課題や日常のボトルネックをピンポイントで解消するマイクロSaaSツールです。"}
        </p>
      </div>

      <div className="mt-6 border-t border-border/60 pt-4">
        <a
          href={product.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand/10 px-4 py-2.5 text-sm font-bold text-brand transition-colors hover:bg-brand hover:text-white"
        >
          <span>ツールを開く</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>
    </article>
  )
}

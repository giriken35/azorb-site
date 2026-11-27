"use client"

import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { useLanguage } from "@/lib/i18n-context"
import type { NotionProduct } from "@/lib/notion"
import { MicroSaasCard } from "@/components/micro-saas-card"

interface ProductsCatalogViewProps {
  products: NotionProduct[]
}

export function ProductsCatalogView({ products }: ProductsCatalogViewProps) {
  const { t } = useLanguage()

  return (
    <main className="mx-auto min-h-screen w-full max-w-[1500px] px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Navigation & Count */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-semibold text-muted-foreground shadow-sm transition-all hover:border-brand/40 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Azorb トップへ戻る</span>
        </Link>

        <div className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand/5 px-4 py-1.5 text-sm font-bold text-brand">
          <span>全 {products.length} 件のプロダクト</span>
        </div>
      </div>

      {/* Catalog Section */}
      <section className="mb-24 rounded-3xl border border-border bg-card/60 p-6 shadow-sm backdrop-blur-sm sm:p-12">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-flex items-center rounded-full border border-brand/25 bg-brand/5 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand">
            Full Catalog
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Micro-SaaS Catalog
          </h1>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Azorbが企画・開発したすべてのニッチツール・マイクロSaaS一覧（最新更新順）
          </p>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <MicroSaasCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-surface/70 px-6 py-16 text-center">
            <p className="text-base font-medium text-muted-foreground">
              現在公開中のプロダクトはありません。
            </p>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 pt-10 pb-12 text-center text-sm text-muted-foreground">
        <div className="mb-6 flex flex-wrap justify-center gap-x-6 gap-y-4">
          <Link href="/terms" className="hover:text-brand transition-colors">{t.footer.terms}</Link>
          <Link href="/privacy" className="hover:text-brand transition-colors">{t.footer.privacy}</Link>
          <Link href="/legal" className="hover:text-brand transition-colors">{t.footer.legal}</Link>
          <Link href="/contact" className="hover:text-brand transition-colors">{t.about.l4}</Link>
        </div>
        <p className="font-medium tracking-wide">&copy; {new Date().getFullYear()} Azorb. All rights reserved.</p>
        <p className="mt-3 text-xs opacity-60 tracking-wider">{t.footer.built}</p>
      </footer>
    </main>
  )
}

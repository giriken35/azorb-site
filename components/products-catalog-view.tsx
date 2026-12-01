"use client"

import { useMemo, useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft, Search, X } from "lucide-react"
import { useLanguage } from "@/lib/i18n-context"
import type { NotionProduct } from "@/lib/notion"
import { MicroSaasCard } from "@/components/micro-saas-card"

interface ProductsCatalogViewProps {
  products: NotionProduct[]
}

const FIXED_CATEGORIES = [
  "店舗・ビジネス運営",
  "暮らし・お金・防衛",
  "クリエイター・EC",
  "仕事術・ヘルスケア",
  "開発・AI活用",
] as const

const ALL_TAB = "すべて"

export function ProductsCatalogView({ products }: ProductsCatalogViewProps) {
  const { t } = useLanguage()
  const router = useRouter()
  const searchParams = useSearchParams()

  const initialCategory = searchParams.get("category")
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategory && (FIXED_CATEGORIES as readonly string[]).includes(initialCategory)
      ? initialCategory
      : ALL_TAB
  )
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    const paramCat = searchParams.get("category")
    if (paramCat && (FIXED_CATEGORIES as readonly string[]).includes(paramCat)) {
      setSelectedCategory(paramCat)
    } else if (!paramCat) {
      setSelectedCategory(ALL_TAB)
    }
  }, [searchParams])

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { [ALL_TAB]: products.length }
    for (const cat of FIXED_CATEGORIES) {
      counts[cat] = 0
    }
    for (const p of products) {
      if (p.category && counts[p.category] !== undefined) {
        counts[p.category] += 1
      } else if (p.category) {
        counts[p.category] = (counts[p.category] ?? 0) + 1
      }
    }
    return counts
  }, [products])

  const tabs = useMemo(() => {
    const list: string[] = [ALL_TAB, ...FIXED_CATEGORIES]
    if ((categoryCounts["その他"] ?? 0) > 0) {
      list.push("その他")
    }
    return list
  }, [categoryCounts])

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === ALL_TAB || product.category === selectedCategory
      if (!matchesCategory) return false

      if (!q) return true
      return (
        product.name.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
      )
    })
  }, [products, selectedCategory, searchQuery])

  const handleSelectCategory = (category: string) => {
    setSelectedCategory(category)
    const params = new URLSearchParams(searchParams.toString())
    if (category === ALL_TAB) {
      params.delete("category")
    } else {
      params.set("category", category)
    }
    const queryString = params.toString()
    router.replace(queryString ? `/products?${queryString}` : "/products", {
      scroll: false,
    })
  }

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
        <div className="mb-10 text-center">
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

        {/* Search & Category Filter Controls */}
        <div className="mb-10 space-y-5">
          {/* Search Input */}
          <div className="mx-auto max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="キーワードで探す（例：引っ越し、口コミ、確定申告…）"
                aria-label="プロダクトをキーワードで検索"
                className="w-full rounded-full border border-border bg-surface py-3 pl-11 pr-10 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground/70 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="検索キーワードをクリア"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="利用シーン・ターゲット別カテゴリ"
            className="flex flex-wrap items-center justify-center gap-2"
          >
            {tabs.map((tab) => {
              const isActive = selectedCategory === tab
              const count = categoryCounts[tab] ?? 0
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(tab)}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    isActive
                      ? "border-brand bg-brand text-white shadow-sm"
                      : "border-border bg-surface text-muted-foreground hover:border-brand/40 hover:text-foreground"
                  }`}
                >
                  <span>{tab}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <MicroSaasCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-surface/70 px-6 py-16 text-center">
            <p className="text-base font-medium text-muted-foreground">
              条件に一致するプロダクトが見つかりませんでした。
            </p>
            {(selectedCategory !== ALL_TAB || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("")
                  handleSelectCategory(ALL_TAB)
                }}
                className="mt-4 inline-flex items-center rounded-full border border-border bg-surface px-4 py-2 text-xs font-bold text-foreground transition-colors hover:border-brand/40 hover:text-brand"
              >
                絞り込みをリセット
              </button>
            )}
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

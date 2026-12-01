import { Suspense } from "react"
import type { Metadata } from "next"
import { getNotionProducts } from "@/lib/notion"
import { ProductsCatalogView } from "@/components/products-catalog-view"

export const revalidate = 3600

export const metadata: Metadata = {
  title: "Micro-SaaS Catalog | Azorb",
  description: "Azorbが企画・開発したすべてのニッチツール・マイクロSaaS一覧（最新更新順）。",
}

export default async function ProductsPage() {
  const products = await getNotionProducts()
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ProductsCatalogView products={products} />
    </Suspense>
  )
}

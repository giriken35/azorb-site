import { getNotionProducts } from "@/lib/notion"
import { HomeContent } from "@/components/home-content"

export const revalidate = 3600

export default async function Page() {
  const products = await getNotionProducts()
  return <HomeContent products={products} />
}

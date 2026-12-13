import CategoryData from "@/features/home-page/components/filter/category-data";
import FiltersArea from "@/features/home-page/components/filter/filters-area";
import ProductsData from "@/features/home-page/components/products/products-data";
import { Suspense } from "react";

interface HomeProps {
  searchParams: Promise<{ categoryId?: string, q?: string }>
}

export default function Home({ searchParams }: HomeProps) {
  return (
    <main className="pt-26">
      <FiltersArea>
        <CategoryData />
      </FiltersArea>
      <Suspense>
        <WithParams searchParams={searchParams} />
      </Suspense>
    </main>
  )
}

async function WithParams({ searchParams }: HomeProps) {
  const { categoryId, q } = await searchParams
  return (
    <ProductsData categoryId={categoryId} q={q} />
  )
}

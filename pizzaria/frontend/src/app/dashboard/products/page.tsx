import { Package } from "lucide-react"
import { ProductForm } from "@/components/dashboard/product-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { apiClient } from "@/lib/api"
import { getToken } from "@/lib/cookie"
import type { CategoriesResponse, ProductResponse } from "@/lib/types"
import { DeleteProduct } from "@/components/dashboard/delete-product"

export const instant = false

export default async function Products() {
  const token = await getToken()
  const [products, categories] = await Promise.all([
    apiClient<ProductResponse[]>("/products", { token }),
    apiClient<CategoriesResponse[]>("/category", { token }),
  ])

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">Produtos</h1>
        </div>
        <ProductForm categories={categories} />
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden border-app-border bg-app-card text-white transition-shadow hover:shadow-md"
            >
              <div className="aspect-video w-full bg-app-background">
                <img
                  src={product.banner}
                  alt={product.name}
                  className="h-60 w-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle className="flex items-center justify-between gap-2 text-base md:text-lg">
                  <div className="flex flex-row gap-2 items-centes">
                    <Package className="h-5 w-5 shrink-0" />
                    {product.name}
                  </div>
                  <DeleteProduct productId={product.id} />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-semibold text-brand-primary">
                  {new Intl.NumberFormat("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  }).format(product.price / 100)}
                </p>
                <p className="text-sm text-gray-200">{product.description}</p>
                <p className="text-sm text-gray-300">
                  Categoria: {product.category.name}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-app-border bg-app-card p-6 text-center text-gray-200">
          Nenhum produto cadastrado.
        </p>
      )}
    </div>
  )
}

import { getToken } from "@/lib/cookie"
import { apiClient } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { CategoriesResponse } from "@/lib/types"
import { Card, CardTitle, CardHeader, CardContent } from "@/components/ui/card"
import { Tags } from "lucide-react"
import { CategoryForm } from "@/components/dashboard/category-form"

export const instant = false

export default async function Categories() {
  const token = await getToken()
  const categories = await apiClient<CategoriesResponse[]>('/category', {
    token
  })

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Categorias</h1>
        </div>
        <CategoryForm />
      </div>

      {categories.length !== 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map((category) => (
            <Card
              key={category.id}
              className="bg-app-card border-app-border transition-shadow hover:shadow-md text-white"
            >
              <CardHeader>
                <CardTitle className="gap-2 flex items-center text-base md:text-lg">
                  <Tags className="w-5 h-5" />
                  {category.name}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-200 text-sm">
                  id: {category.id}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

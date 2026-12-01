"use server"
import { apiClient } from "@/lib/api"
import { CategoriesResponse } from "@/lib/types"
import { getToken } from "@/lib/cookie"
import { revalidatePath } from "next/cache"

export async function createCategoryAction(formData: FormData) {

  try {
    const token = await getToken()
    const name = formData.get("name") as string
    await apiClient<CategoriesResponse>('/category', {
      method: 'POST',
      body: JSON.stringify({ name }),
      token,
    })

    // atualizando a pagina de lista de categorias, quando uma nova é criada
    revalidatePath('/dashboard/categories')

    return { success: true, error: '', }
  } catch (error) {
    console.error(error)
    if(error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Error ao criar a categoria!" }
  }
}

"use server"

import { revalidatePath } from "next/cache"
import { getToken } from "@/lib/cookie"
import { apiClient } from "@/lib/api"
import { ProductResponse } from "@/lib/types"

function getPriceInCents(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return null

  const match = value.trim().match(/^(\d+)(?:[.,](\d{1,2}))?$/)
  if (!match) return null

  const wholePart = Number(match[1])
  const fractionalPart = Number((match[2] ?? "").padEnd(2, "0"))
  const price = wholePart * 100 + fractionalPart

  return Number.isSafeInteger(price) && price > 0 ? price : null
}

export async function createProductAction(formData: FormData) {
  try {
    const name = formData.get("name")
    const description = formData.get("description")
    const categoryId = formData.get("category_id")
    const file = formData.get("file")
    const price = getPriceInCents(formData.get("price"))

    if (typeof name !== "string" || !name.trim()) {
      return { success: false, error: "Informe o nome do produto." }
    }
    if (typeof description !== "string" || !description.trim()) {
      return { success: false, error: "Informe a descrição do produto." }
    }
    if (typeof categoryId !== "string" || !categoryId) {
      return { success: false, error: "Selecione uma categoria." }
    }
    if (price === null) {
      return { success: false, error: "Informe um preço válido maior que zero." }
    }
    if (!(file instanceof File) || file.size === 0) {
      return { success: false, error: "Selecione uma imagem para o produto." }
    }
    if (!["image/jpeg", "image/png"].includes(file.type)) {
      return { success: false, error: "A imagem deve estar no formato JPG, JPEG ou PNG." }
    }
    if (file.size > 4 * 1024 * 1024) {
      return { success: false, error: "A imagem deve ter no máximo 4 MB." }
    }

    const productData = new FormData()
    productData.set("name", name.trim())
    productData.set("price", String(price))
    productData.set("description", description.trim())
    productData.set("category_id", categoryId)
    productData.set("file", file)

    const token = await getToken()
    await apiClient<ProductResponse>("/product", {
      method: "POST",
      body: productData,
      token,
    })

    revalidatePath("/dashboard/products")
    return { success: true, error: "" }
  } catch (error) {
    console.error(error)
    if (error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Erro ao criar o produto." }
  }
}

export async function deleteProductAction(productId: string) {

  try {
    const token = await getToken()

    await apiClient(`/product?product_id=${productId}`, {
      method: 'DELETE',
      token,
    })

    revalidatePath('/dashboard/categories')

    return { success: true, error: '', }
  } catch (error) {
    console.error(error)
    if(error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Error ao deletar o produto!" }
  }
}

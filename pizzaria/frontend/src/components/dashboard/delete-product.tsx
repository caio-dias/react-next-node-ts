"use client"
import { Button } from "@/components/ui/button"
import { Trash } from "lucide-react"
import { deleteProductAction } from "@/actions/products"
import { useRouter } from "next/navigation"

interface DeleteProductProps {
  productId: string
}

export function DeleteProduct({ productId }: DeleteProductProps) {
  const router = useRouter()

  async function handleDeleteProduct() {
    const result = await deleteProductAction(productId)
    console.log(result)
    if(result.success) {
      router.refresh()
    }
  }
  
  return(
    <Button onClick={handleDeleteProduct} variant="destructive">
      <Trash className="h-5 w-5 "/> 
    </Button>
  )
}
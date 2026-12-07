"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"
import { createProductAction } from "@/actions/products"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import type { CategoriesResponse } from "@/lib/types"

interface ProductFormProps {
  categories: CategoriesResponse[]
}

export function ProductForm({ categories }: ProductFormProps) {
  const [open, setOpen] = useState(false)
  const [error, setError] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()

  async function handleCreateProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setSubmitting(true)

    const form = event.currentTarget
    const formData = new FormData(form)
    const result = await createProductAction(formData)

    setSubmitting(false)
    if (!result.success) {
      setError(result.error)
      return
    }

    form.reset()
    setOpen(false)
    router.refresh()
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen)
        if (isOpen) setError("")
      }}
    >
      <DialogTrigger>
        <div className="flex cursor-pointer items-center rounded-xl bg-brand-primary p-2 font-semibold text-white">
          <Plus className="mr-2 h-5 w-5" />
          Novo produto
        </div>
      </DialogTrigger>

      <DialogContent className="max-h-[90vh] overflow-y-auto border-app-border bg-app-card p-6 text-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Novo produto</DialogTitle>
        </DialogHeader>

        <form className="space-y-4" onSubmit={handleCreateProduct}>
          <div className="space-y-2">
            <Label htmlFor="name">Nome do produto</Label>
            <Input
              id="name"
              name="name"
              required
              placeholder="Ex.: Pizza Margherita"
              className="border-app-border bg-app-background text-white"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="price">Preço (R$)</Label>
            <Input
              id="price"
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              required
              placeholder="35.00"
              className="border-app-border bg-app-background text-white"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea
              id="description"
              name="description"
              required
              placeholder="Descreva os ingredientes ou detalhes do produto..."
              className="border-app-border bg-app-background text-white"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="category_id">Categoria</Label>
            <select
              id="category_id"
              name="category_id"
              required
              defaultValue=""
              disabled={categories.length === 0}
              className="h-10 w-full rounded-md border border-app-border bg-app-background px-3 text-sm text-white disabled:opacity-60"
            >
              <option value="" disabled>
                Selecione uma categoria
              </option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            {categories.length === 0 && (
              <p className="text-sm text-gray-300">
                Cadastre uma categoria antes de criar um produto.
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="file">Imagem do produto</Label>
            <Input
              id="file"
              name="file"
              type="file"
              accept="image/jpeg,image/png"
              required
              className="h-auto border-app-border bg-app-background py-2 text-white"
            />
            <p className="text-xs text-gray-300">JPG, JPEG ou PNG, até 4 MB.</p>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          <Button
            type="submit"
            disabled={submitting || categories.length === 0}
            className="w-full bg-brand-primary text-white hover:bg-brand-primary"
          >
            {submitting ? "Criando..." : "Criar produto"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}

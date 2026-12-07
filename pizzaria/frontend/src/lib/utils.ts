export { cn } from "cn"

export function formatPrice(price: number): string {
  const reais = price / 100

  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(reais)
}

export interface User {
  id: string
  name: string
  email: string
  role: "STAFF" | "ADMIN"
}

export interface LoginResponse {
  id: string
  name: string
  email: string
  role: "STAFF" | "ADMIN"
  token: string
}

export interface CategoriesResponse {
  id: string
  name: string
}

export interface ProductCategory {
  id: string
  name: string
}

export interface ProductResponse {
  id: string
  name: string
  price: number
  description: string
  banner: string
  disabled: boolean
  category_id: string
  createdAt: string
  category: ProductCategory
}

export interface Items {
  id: string
  amount: number
  product: {
    id: string
    name: string
    price: number
    description: string
    banner: string
  }
}

export interface Order {
  id: string
  table: string
  name?: string
  status: boolean // false = em produção, true = finalizado
  draft: boolean // true = rascunho, false = enviar para producao
  createdAt: string
  items?: Items[]
}

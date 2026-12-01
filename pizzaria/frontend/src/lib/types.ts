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

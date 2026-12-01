"use server"
import { apiClient } from "@/lib/api"
import { User, LoginResponse } from "@/lib/types"
import { setToken, getToken, removeToken } from "@/lib/cookie"
import { redirect } from "next/navigation"

export async function registerAction(
  prevState: {
    success: boolean,
    error: string,
    redirecTo?: string,
  } | null,
  formData: FormData,
) {

  try {    
    // pegando os dados do form, via attr name
    const name = formData.get("name") as string 
    const email = formData.get("email") as string
    const password = formData.get("password") as string
  
    await apiClient<User>('/users', {
      method: 'POST',
      body: JSON.stringify({ name, email, password })
    })

    return { success: true, error: '', redirectTo: '/login' }
  } catch (error) {
    console.error(error)
    if(error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Error ao criar a conta!" }
  }
}

export async function loginAction(
  prevState: {
    success: boolean,
    error: string,
    redirecTo?: string,
  } | null,
  formData: FormData,
) {

  try {    
    const email = formData.get("email") as string
    const password = formData.get("password") as string

    const response = await apiClient<LoginResponse>('/session', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    })

    await setToken(response.token)

    return { success: true, error: '', redirectTo: '/dashboard' }
  } catch (error) {
    console.error(error)
    if(error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Error ao logar!" }
  }
}

export async function getUser():Promise<User | null> {
  try {
    const token = await getToken()

    if(!token) return null
    
    const user = await apiClient<User>('/me', {
      token
    })

    return user
  } catch (error) {
    console.error(error)
    return null
  }
}


export async function requiredAdmin(): Promise<User> {
  const user = await getUser()

  if (!user) redirect("/login")
  if (user.role !== "ADMIN") redirect("/access-denied")

  return user
}

export async function logout() {
  const token = await removeToken()
  redirect("/login")
}
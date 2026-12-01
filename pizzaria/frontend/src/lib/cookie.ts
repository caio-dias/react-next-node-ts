// server only
import { cookies } from "next/headers"

const COOKIE_PIZZARIA = "token_pizzaria"

export async function getToken():Promise<string | undefined> {
  const cookieStore = await cookies()
  return cookieStore.get(COOKIE_PIZZARIA)?.value
}

export async function setToken(token: string) {
  const cookieStore = await cookies()
  return cookieStore.set(COOKIE_PIZZARIA, token, {
    httpOnly: true,
    maxAge: 60 * 60 * 24 * 30, // 30 DIAS,
    path: '/',
    secure: process.env.NODE_ENV === 'production',
  })
}

export async function removeToken() {
  const cookieStore = await cookies()
  return cookieStore.delete(COOKIE_PIZZARIA)
}

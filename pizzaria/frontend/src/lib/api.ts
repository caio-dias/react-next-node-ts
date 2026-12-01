const API_URL = process.env.NEXT_PUBLIC_API_URL as string

export function getApiUrl() {
  return API_URL
}

interface FetchOptions extends RequestInit {
  token?: string // Authorization
  cache?: "force-cache" | "no-store" // cache padrão
  next?: {
    revalidate?: false | 0 | number, // tempo de cache em ms
    tags?: string[],
  }
}

// o <T> é um tipo generico, ele vai assumir o tipo e o retorno, quando passarmos um para ele
export async function apiClient<T>(
  endpoint: string,
  options: FetchOptions = {}
): Promise<T> {
  const { token, ...fetchOptions } = options
  const headers: Record<string, string> = {
    ...(fetchOptions.headers as Record<string, string>)
  }
  
  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  if(!(fetchOptions.body instanceof FormData)) {
    headers["Content-type"] = "application/json"
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
  })

  if(!response.ok) {
    const error = await response.json().catch(() => ({
      error: "ERRO HTTP: " + response.status
    }))

    throw new Error(error.error || "Erro na requisição")
  }

  return response.json()
}
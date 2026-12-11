import api from "@/services/api"
import { LoginResponse, User } from "@/types"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { createContext, useContext, useEffect, useState } from "react"

interface AuthProviderProps {
  children: React.ReactNode
}

interface AuthContextData {
  user: User | null
  signed: boolean
  loading: boolean
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}

const AuthContext = createContext({} as AuthContextData)

// o contexto exporta tudo que esta nele, para as rotas que ele engloba
export function AuthProvider({ children }: AuthProviderProps) {
  const [signed, setSigned] = useState(false)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    async function loadData() {
      await loadStorageData()
    }

    loadData()
  }, [])

  async function loadStorageData() {
    try {
      setLoading(true)
      const storageToken = await AsyncStorage.getItem("@token:pizzaria")
      const storageUser = await AsyncStorage.getItem("@user:pizzaria")
      
      if(storageToken && storageUser) {
        setUser(JSON.parse(storageUser))
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  async function signIn(email: string, password: string) {
    try {
      const response = await api.post<LoginResponse>('/session', {
        email,
        password,
      })

      const { token, ...userData } = response.data

      await AsyncStorage.setItem("@token:pizzaria", token)
      await AsyncStorage.setItem("@user:pizzaria", JSON.stringify(userData))
      setUser(response.data)
    } catch(error: any) {
      if (error.response?.data?.error) {
        console.log(error.response.data.error)
      }
      console.log(error)
    }
  }

  async function signOut() {
    await AsyncStorage.removeItem("@token:pizzaria")
    await AsyncStorage.removeItem("@user:pizzaria")
    setUser(null)
  }

  // retornando o contexto e seus values, que são as props que podem ser acessadas pelas paginas filhas dele
  return (
    <AuthContext
      value={{
        signed: !!user,
        loading,
        signIn,
        signOut,
        user,
      }}
    >
      {children}
    </AuthContext>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error("Contexto não foi encontrado!")
  }

  return context
}

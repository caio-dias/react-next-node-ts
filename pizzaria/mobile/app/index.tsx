import { colors } from "@/constants/Theme"
import { useRouter, useSegments } from "expo-router"
import { useEffect } from "react"
import { ActivityIndicator, StyleSheet, View } from "react-native"
import { useAuth } from "../contexts/AuthContext"

export default function Index() {
  const { loading, signed } = useAuth()
  const segments = useSegments()
  const router = useRouter()

  useEffect(() => {
    if (loading) return
    // retorna um array com os segmentos da URL atual
    // se estiver em /login = ['login']
    // se estiver em /(authenticated)/ dashboard = ['(authenticated), 'login']
    const inAuthGroup = segments[0] === "(authenticated)" // se o usuario esta em uma pagina que precisa estar logado

    if (!signed && inAuthGroup) {
      router.replace("/login")
    } else if (signed && !inAuthGroup) {
      router.replace("/(authenticated)/dashboard")
    } else if (!signed) {
      router.replace("/login")
    }
  }, [loading, signed, router])

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.brand} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
})
import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { colors, fontSize, spacing } from "@/constants/Theme"
import { useAuth } from "@/contexts/AuthContext"
import { useRouter } from "expo-router"
import { useState } from "react"
import {
  Alert,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  View
} from "react-native"

// pagina inicial da app
export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { signIn } = useAuth()
  const router = useRouter()
  
  async function handleLogin() {
    if(!email.trim() || !password.trim()) {
      Alert.alert('Preencha todos os campos!')
      return
    }
    try {
      setIsLoading(true)
      await signIn(email, password)
      router.replace("/(authenticated)/dashboard")
    } catch (error) {
      console.log(error)
      Alert.alert('Erro ao fazer o login!')
    } finally {
      setIsLoading(false)
    }
  }

  return(
    // manipula tela qdo abre o teclado
    <KeyboardAvoidingView
      behavior={"padding"}
      style={styles.container}
    >
      {/* tudo que está aqui dentro é scrolavel */}
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.logoContainer}>
          <Text style={styles.logoText}>
            Pizza<Text style={styles.logoBrand}>Planet</Text>
          </Text>
          <Text style={styles.logoSubTitle}>
            O app do garçom
          </Text>
        </View>
        <View style={styles.formContainer}>
          <Input
            label="Email"
            placeholder="Digite o seu email"
            placeholderTextColor={colors.gray}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />

          <Input
            label="Senha"
            placeholder="Digite a sua senha"
            placeholderTextColor={colors.gray}
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />

          <Button
            title="Acessar"
            loading={isLoading}
            onPress={handleLogin}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
  scrollContent: {
    justifyContent: "center",
    flexGrow: 1,
    paddingHorizontal: spacing.xl
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: spacing.xl
  },
  logoText: {
    fontSize: 34,
    fontWeight: "bold",
    color: colors.primary

  },
  logoBrand: {
    color: colors.brand
  },
  logoSubTitle: {
    color: colors.primary,
    fontSize: fontSize.lg,
  },
  formContainer: {
    gap: spacing.md
  }
})
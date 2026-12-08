import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { colors, fontSize, spacing } from "@/constants/Theme"
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native"

// pagina inicial da app
export default function Login() {
  return(
    // manipula tela qdo abre o teclado
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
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
          />

          <Input
            label="Senha"
            placeholder="Digite a sua senha"
            placeholderTextColor={colors.gray}
            secureTextEntry={true}
          />

          <Button
            title="Acessar"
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
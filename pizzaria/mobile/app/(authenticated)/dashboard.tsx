import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import {
  borderRadius,
  colors,
  fontSize,
  spacing,
} from "@/constants/Theme"
import { useAuth } from "@/contexts/AuthContext"
import api from "@/services/api"
import { Order } from "@/types"
import { useRouter } from "expo-router"
import { StatusBar } from "expo-status-bar"
import { useState } from "react"
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

export default function Dashboard() {
  const { signOut } = useAuth()
  const insets = useSafeAreaInsets()
  const router = useRouter()
  const [tableNumber, setTableNumber] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleOpenTable() {
    const table = parseInt(tableNumber)
    console.log(table, typeof table)
    if (!tableNumber) Alert.alert('Digite o numero da mesa!')
    if (isNaN(table) || table <= 0) Alert.alert('Digite um numero valido, para a mesa!')

    try {
      setLoading(true)
      const response = await api.post<Order>("/order", {
        table: table,
        name: 'cliente'
      })
      
      router.push({
        pathname: "/(authenticated)/order",
        params: {
          table: response.data.table.toString(),
          order_id: response.data.id,
        }
      })
      setTableNumber("")
    } catch (error) {
      console.log(error)
      Alert.alert('Falha ao abrir a mesa, tente novamente mais tarde!')
    }
  }

  return(
    <View style={styles.container}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          <View style={[styles.header, { paddingTop: insets.top + 24 }]}>
            <TouchableOpacity
              onPress={signOut}
              style={styles.signOutButton}
            >
              <Text
              style={styles.signOutText}
            >
              Sair
            </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.content}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoText}>
                Pizza<Text style={styles.logoBrand}>Planet</Text>
              </Text>
            </View>

            <Text style={styles.title}>Novo pedido</Text>
            <Input
              style={styles.input}
              placeholder="Numero da mesa"
              placeholderTextColor={colors.gray}
              value={tableNumber}
              onChangeText={setTableNumber}
              keyboardType="numeric"
            />
            <Button
              title="Abrir mesa"
              onPress={handleOpenTable}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  keyboardContainer: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
  },
  signOutButton: {
    backgroundColor: colors.red,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: borderRadius.md,
  },
  signOutText: {
    color: colors.primary,
    fontSize: fontSize.md,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.xl,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: spacing.xl,
  },
  logoText: {
    fontSize: 34,
    fontWeight: "bold",
    color: colors.primary,
  },
  logoBrand: {
    color: colors.brand,
  },
  title: {
    fontSize: fontSize.xl,
    color: colors.primary,
    textAlign: "center",
    marginBottom: spacing.md,
  },
  input: {
    marginBottom: spacing.md,
  },
})
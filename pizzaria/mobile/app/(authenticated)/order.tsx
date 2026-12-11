import { Select } from "@/components/Select"
import { colors, fontSize, spacing } from "@/constants/Theme"
import api from "@/services/api"
import { Category } from "@/types"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

export default function Order() {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { order_id, table } = useLocalSearchParams<{
    order_id: string
    table: string
  }>()
  const [categories, setCategories] = useState<Category[]>([])
  const [selectedCategory, setSelectedCategory] = useState("")
  const [loadingCategories, setLoadingCategories] = useState(false)

  useEffect(() => {
    loadCategories()
  }, [])

  async function loadCategories() {
    try {
      const response = await api.get<Category[]>('/category')
      console.log(response.data)
      setCategories(response.data)
    } catch (error) {
      console.log(error)
    } finally {
      setLoadingCategories(false)
    }
  }

  if (loadingCategories) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color={colors.brand}
        />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>
            Mesa {table}
          </Text>
          <Pressable
            onPress={() => router.back()}
            style={styles.headerButton}
          >
            <Text style={styles.headerButtonText}>
              Deletar pedido
            </Text>
          </Pressable>
        </View>
      </View>

      <ScrollView style={styles.scrollContent}>
        <Select
          label="Categorias"
          placeholder="Selecione a categoria"
          options={categories.map(category => ({
            label: category.name,
            value: category.id,
          }))}
          selectedValue={selectedCategory}
          onValueChange={setSelectedCategory}
        />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background
  },
  header: {
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.borderColor,
    paddingBottom: spacing.lg,
    paddingHorizontal: spacing.lg,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    fontSize: fontSize.lg,
    color: colors.primary,
    fontWeight: "bold",
  },
  headerButton: {
    backgroundColor: colors.red,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.borderColor,
    textAlign: "center",
    borderRadius: 8,
  },
  headerButtonText: {
    fontSize: fontSize.sm,
    color: "#fff",
  },
  scrollContent: {
    padding: spacing.lg,
  },
})
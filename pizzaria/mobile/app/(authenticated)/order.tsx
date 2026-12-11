import { Button } from "@/components/Button"
import { OrderItem } from "@/components/OrderItem"
import { QuantityControl } from "@/components/QuantityControl"
import { Select } from "@/components/Select"
import { colors, fontSize, spacing } from "@/constants/Theme"
import api from "@/services/api"
import { Category, Item, Product } from "@/types"
import { Ionicons } from "@expo/vector-icons"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native"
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

  const [products, setProducts] = useState<Product[]>([])
  const [selectedProduct, setSelectedProduct] = useState("")
  const [productQuantity, setProductQuantity] = useState(1)
  const [orderItems, setOrderItems] = useState<Item[]>([])

  const [loadingCategories, setLoadingCategories] = useState(true)
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [loadingAddItem, setLoadingAddItem] = useState(false)

  useEffect(() => {
    async function loadDataCategories() {
      await loadCategories()
    }

    loadDataCategories()
  }, [])

  useEffect(() => {
    if (selectedCategory) {
      loadProducts(selectedCategory)
    } else {
      setProducts([])
      setSelectedCategory("")
    }
  }, [selectedCategory])

  async function loadCategories() {
    try {
      const response = await api.get<Category[]>("/category")
      setCategories(response.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoadingCategories(false)
    }
  }

  async function loadProducts(categoryId: string) {
    try {
      setLoadingProducts(true)

      const response = await api.get<Product[]>("/category/product", {
        params: { category_id: categoryId },
      })

      setProducts(response.data)
    } catch (err) {
      console.log(err)
    } finally {
      setLoadingProducts(false)
    }
  }

  async function handleAddItem() {
    try {
      setLoadingAddItem(true)
      const response = await api.post<Item>("/order/add", {
        order_id,
        product_id: selectedProduct,
        amount: productQuantity,
      })

      setOrderItems([...orderItems, response.data])
      setSelectedCategory("")
      setSelectedProduct("")
      setProductQuantity(1)
    } catch (error) {
      console.log(error)
    } finally {
      setLoadingAddItem(false)
    }
  }

  function handleAdvance() {
    if (orderItems.length === 0) {
      return
    }

    router.push({
      pathname: "/(authenticated)/finishOrder",
      params: {
        order_id,
        table,
      }
    })
  }

  async function handleRemoveItem(item_id: string) {
    try {
      await api.delete("/order/remove", {
        params: { item_id }
      })

      const updatedItems = orderItems.filter(item => item.id !== item_id)
      setOrderItems(updatedItems)
      Alert.alert("Item removido", "o item foi removido do pedido!")
    } catch (error) {
      console.log(error)
      Alert.alert("Erro ao remover o item", "tente novamente mais tarde!")
    }
  }

  if (loadingCategories) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.brand} />
      </View>
    )
  }

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Mesa {table}</Text>

          <Pressable style={styles.closeButton} onPress={() => router.back()}>
            <Ionicons name="trash" size={20} color={colors.primary} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.scrollContent}
        contentContainerStyle={{ paddingBottom: insets.bottom + 50 }}
      >
        <Select
          label="Categorias"
          placeholder="Selecione a categoria..."
          options={categories.map((category) => ({
            label: category.name,
            value: category.id,
          }))}
          selectedValue={selectedCategory}
          onValueChange={setSelectedCategory}
        />

        {loadingProducts ? (
          <ActivityIndicator size="small" color={colors.brand} />
        ) : (
          selectedCategory && (
            <Select
              placeholder="Selecione um produto..."
              options={products.map((product) => ({
                label: product.name,
                value: product.id,
              }))}
              selectedValue={selectedProduct}
              onValueChange={setSelectedProduct}
            />
          )
        )}

        {selectedProduct && (
          <View style={styles.quantitySection}>
            <Text style={styles.quantityLabel}>Quantidade</Text>
            <QuantityControl
              quantity={productQuantity}
              onIncrement={() => {setProductQuantity(productQuantity + 1)}}
              onDecrement={() => {
                if (productQuantity <= 1) {
                  setProductQuantity(1)
                  return
                }
                setProductQuantity(productQuantity - 1)
              }}
            />
          </View>
        )}

        {selectedProduct && (
          <Button
            title="Adicionar ao pedido"
            variant="secondary"
            onPress={handleAddItem}
          />
        )}

        {orderItems.length > 0 && (
          <View style={styles.orderItemsSection}>
            <Text style={styles.orderItemsSectionTitle}>
              Itens adicionados ao pedido:
            </Text>
            {orderItems.map((item) => (
              <OrderItem
                item={item}
                key={item.id}
                onRemove={handleRemoveItem}
              />
            ))}
          </View>
        )}

        {orderItems.length > 0 && (
          <View>
            <Button
              style={styles.footer}
              title="Avançar"
              onPress={handleAdvance}
            /> 
          </View>
        )}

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
    backgroundColor: colors.background,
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
    fontSize: fontSize.xl,
    color: colors.primary,
    fontWeight: "bold",
  },
  closeButton: {
    backgroundColor: colors.red,
    padding: spacing.sm,
    borderRadius: 8,
  },
  scrollContent: {
    padding: spacing.lg,
    gap: 14,
  },
  quantitySection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing.md,
  },
  quantityLabel: {
    color: colors.primary,
    fontSize: fontSize.lg,
    fontWeight: "bold",
  },
  orderItemsSection: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  orderItemsSectionTitle: {
    color: colors.primary,
    fontWeight: "bold",
    fontSize: fontSize.lg,
  },
  footer: {
    marginTop: 24,
  },
})
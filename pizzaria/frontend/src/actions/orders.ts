"use server"
import { apiClient } from "@/lib/api"
import { getToken } from "@/lib/cookie"
import { revalidatePath } from "next/cache"
import { Order } from "@/lib/types"

export async function getOrdersAction() {

  try {
    const token = await getToken()
    const orders = await apiClient<Order[]>('/orders?draft=false', {
      method: 'GET',
      cache: "no-store",
      token,
    })

    revalidatePath('/dashboard')

    const pendingOrders = orders.filter(order => !order.status)

    return { orders: pendingOrders, success: true, error: '', }
  } catch (error) {
    console.error(error)
    if(error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Error ao listar pedidos!" }
  }
}

export async function getOrderDetailAction(orderId: string|null) {
  try {
    const token = await getToken()
    const order = await apiClient<Order>(`/order/detail?order_id=${orderId}`, {
      method: 'GET',
      cache: "no-store",
      token,
    })

    revalidatePath('/dashboard')

    return { order, success: true, error: '', }
  } catch (error) {
    console.error(error)
    if(error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Error ao listar pedidos!" }
  }
}

export async function finishOrderAction(order_id: string|null) {
  try {

    if(!order_id) return { success: false, error: 'finishOrderAction or order id é igual a null', }
    
    const token = await getToken()
    await apiClient(`/order/finish`, {
      method: 'PUT',
      body: JSON.stringify({ order_id }),
      cache: "no-store",
      token,
    })

    revalidatePath('/dashboard')

    return { success: true, error: '', }
  } catch (error) {
    console.error(error)
    if(error instanceof Error) {
      return { success: false, error: error.message }
    }
    return { success: false, error: "Error ao finalizar o pedido!" }
  }
}

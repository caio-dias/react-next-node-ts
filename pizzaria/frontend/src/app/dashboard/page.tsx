"use client"
import { useState, useEffect, use } from "react"
import { Button } from "@/components/ui/button"
import { RefreshCcw } from "lucide-react"
import { Order } from "@/lib/types"
import { getOrdersAction } from "@/actions/orders"
import { Card, CardContent, CardTitle, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { formatPrice } from "@/lib/utils"
import { EyeIcon } from "lucide-react"
import { OrderModal } from "@/components/dashboard/order-modal"

export default function Dashboard() {  
  const [loading, setLoading] = useState(true)
  const [orders, setOrders] = useState<Order[] | undefined>([])
  const [selectedOrder, setSelectedOrder] = useState<null | string>(null)

  const fetchOrders = async () => {
    try {
      const result = await getOrdersAction()
      if (result.success) {
        setOrders(result.orders)
        setLoading(false)
      }
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchOrders()
  }, [])

  const calculateOrderTotal = (order: Order) => {
    if(!order.items) return 0

    const price = order.items.reduce((total, item) => {
      return total + item.product.price * item.amount
    }, 0)

    return formatPrice(price)
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Pedidos</h1>
        </div>
        <Button
          onClick={async () => { await fetchOrders() }}
          className="text-white bg-brand-primary hover:bg-brand-primary"
        >
          <RefreshCcw className="w-5 h-5" />
        </Button>
      </div>
      {loading? (
        <div className="text-center text-gray-300"> 
          Carregando pedidos...
        </div>
      ) : orders?.length === 0 ? (
        <div className="text-center text-gray-300">
          Nenhum pedido encontrado.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {orders?.map(order => (
            <Card
              key={order.id}
              className="bg-app-card border-app-border text-white"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-lg lg:text-xl font-bold">
                    Mesa: {order.table}
                  </CardTitle>
                  <Badge variant="secondary" className="text-xs select-none">
                    produção
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 sm:space-y-4 mt-auto">
                <div>
                  {order.items && order.items.length > 0 && (
                    <div className="space-y-1">
                      {order.items.slice(0, 2).map(item => (
                        <p
                          className="text-xs sm:text-sm text-gray-300 truncate"
                          key={item.id}
                        >
                          - {item.amount}x - {item.product.name}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex flex-col xl:flex-row items-center justify-between pt-4 border-t border-app-border gap-3">
                  <div className="self-start">
                    <p className="text-sm md:text-base text-gray-400">Total</p>
                    <p className="text-base font-bold text-brand-primary">
                      {calculateOrderTotal(order)}
                    </p>
                  </div>
                  <Button
                    onClick={() => { setSelectedOrder(order.id) }}
                    size="xs"
                    className="bg-brand-primary hover:bg-brand-primary w-full xl:w-auto"
                  >
                    <EyeIcon className="h-5 w-5" />
                    Detalhes
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <OrderModal
        orderId={selectedOrder}
        onClose={async () => {
          setSelectedOrder(null)
          await fetchOrders()
        }}
      />
    </div>

  );
}

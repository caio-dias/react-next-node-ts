import { useState, useEffect } from "react"
import { finishOrderAction, getOrderDetailAction } from "@/actions/orders"
import { Order } from "@/lib/types"
import { formatPrice } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { useRouter } from "next/navigation"

interface OrderModalProps {
  orderId: string | null
  onClose: () => void | Promise<void>
}

export function OrderModal({ orderId, onClose }: OrderModalProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [order, setOrder] = useState<Order | null>(null)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let active = true

    if (!orderId) {
      setOrder(null)
      setError(null)
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    const fetchOrder = async () => {
      try {
        const result = await getOrderDetailAction(orderId)
        if (!active) return

        if (result.success && result.order) {
          setOrder(result.order)
        } else {
          setOrder(null)
          setError(result.error || "Não foi possível carregar o pedido.")
        }
      } catch {
        if (!active) return
        setOrder(null)
        setError("Não foi possível carregar o pedido.")
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchOrder()

    return () => {
      active = false
    }
  }, [orderId])

  const total = order?.items?.reduce(
    (sum, item) => sum + item.product.price * item.amount,
    0
  ) ?? 0

  const finishOrder = async () => {
    const result = await finishOrderAction(orderId)
    console.log(result)
    if (result.success) {
      router.refresh()
      onClose()
    } else {
      console.log(result.error)
    }
  }

  return (
    <Dialog
      open={orderId !== null}
      onOpenChange={(open) => {
        if (!open) void onClose()
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="gap-6 border border-app-border bg-app-card p-6 text-white sm:max-w-md"
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-bold">
            Detalhe do pedido
          </DialogTitle>
        </DialogHeader>

        {loading ? (
          <p className="text-sm text-gray-300">Carregando pedido...</p>
        ) : error ? (
          <p role="alert" className="text-sm text-red-400">{error}</p>
        ) : order ? (
          <>
            <section className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-gray-400">Mesa</p>
                <p className="font-semibold">Mesa {order.table}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">Cliente</p>
                <p className="font-semibold">{order.name || "Não informado"}</p>
              </div>
              <div className="col-span-2">
                <p className="mb-1 text-xs text-gray-400">Status</p>
                <Badge variant="secondary">
                  {order.status ? "Finalizado" : "Em produção"}
                </Badge>
              </div>
            </section>

            <section>
              <h3 className="mb-3 text-sm font-semibold">Itens do pedido</h3>
              <div className="space-y-4">
                {order.items?.length ? (
                  order.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-4 text-sm"
                    >
                      <div>
                        <p className="font-semibold">{item.product.name}</p>
                        <p className="text-xs text-gray-400">
                          Quantidade: {item.amount}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">
                          {formatPrice(item.product.price)}
                        </p>
                        <p className="text-xs text-gray-400">
                          Subtotal: {formatPrice(item.product.price * item.amount)}
                        </p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-gray-400">Nenhum item no pedido.</p>
                )}
              </div>
            </section>

            <div className="flex items-center justify-between border-t border-app-border pt-4">
              <p className="font-semibold">Total</p>
              <p className="text-lg font-bold">{formatPrice(total)}</p>
            </div>
          </>
        ) : (
          <p className="text-sm text-gray-300">Pedido não encontrado.</p>
        )}

        <div className="flex justify-end gap-2">
          <DialogClose render={<Button variant="outline" className="text-black">Fechar</Button>} />
          <Button
            onClick={finishOrder}
            className="bg-brand-primary text-white hover:bg-brand-primary"
          >
            Finalizar pedido
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
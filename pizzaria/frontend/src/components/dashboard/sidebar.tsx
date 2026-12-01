"use client"

import { ShoppingCart, Package, Tags, LogOut } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn" // usado para fazer reenderizacao condicional nos estilos
import { Button } from "@/components/ui/button"
import { logout } from "@/actions/auth"

interface SidebarProps {
  name: string,
}

const menuItems = [
  {
    title: "Pedidos",
    href: "/dashboard",
    icon: ShoppingCart,
  },
  {
    title: "Produtos",
    href: "/dashboard/products",
    icon: Package,
  },
  {
    title: "Categorias",
    href: "/dashboard/categories",
    icon: Tags,
  },
]

export function Sidebar({ name }: SidebarProps ) {
  const pathName = usePathname()
  return (
    <aside className="hidden lg:flex flex-col h-screen w-64 border-r border-app-border bg-app-sidebar">
      <div className="border-b border-app-border p-6">
        <h2 className="text-x1 font-bold text-white">
          Pizza<span className="text-brand-primary">Planet</span>
        </h2>
        <p className="text-sm text-gray-300 mt-1">Olá, {name}</p>
      </div>
      <nav className="flex-1 p-4 space-y-4"> 
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathName === item.href

          return (
            <Link
              key={item.title}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 text-sm rounded-md font-medium transition-colors duration-300",
                isActive ? "bg-brand-primary text-white" : "hover:bg-gray-600"
              )}
            >
              <Icon className="w-5 h-5" />
              {item.title}
            </Link>
          )
        })}
      </nav>
      <div className="border-t border-app-border p-4">
        <form action={logout}>
          <Button
            type="submit"
            variant="ghost"
            className="w-full justify-start gap-3 hover:text-white hover:bg-transparent cursor-pointer"
          >
            <LogOut className="w5 h5" />
            Sair
          </Button>
        </form>
      </div>
    </aside>
  )
}

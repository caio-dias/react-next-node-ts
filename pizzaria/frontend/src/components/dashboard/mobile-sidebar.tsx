"use client"

import {
  ShoppingCart,
  Package,
  Tags,
  LogOut,
  Menu
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "cn" // usado para fazer reenderizacao condicional nos estilos
import { Button } from "@/components/ui/button"
import { 
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetTitle,
  SheetTrigger,
  SheetHeader,
} from "@/components/ui/sheet"
import { useState } from "react"
import { logout } from "@/actions/auth"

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

export function MobileSidebar() {
  const pathName = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden ">
      <header className="sticky top-0 z-50 border-b border-app-border bg-app-card">
        <div className="flex h-16 items-center justify-between px-4">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger className="cursor-pointer">
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent
              side="left"
              className="w-72 p-0 bg-app-sidebar border-app-border"
            >
              <SheetHeader
                className="border-b border-app-border p-6"
              >
                <SheetTitle
                  className="text-xl text-white font-bold"
                >
                  Menu
                </SheetTitle>
              </SheetHeader>
                <nav className="flex flex-col p-4 space-y-4"> 
                  {menuItems.map((item) => {
                    const Icon = item.icon
                    const isActive = pathName === item.href

                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2 text-sm rounded-md font-medium transition-colors duration-300 text-white",
                          isActive ? "bg-brand-primary text-white" : "hover:bg-gray-600"
                        )}
                      >
                        <Icon className="w-5 h-5" />
                        {item.title}
                      </Link>
                    )
                  })}
                </nav>
                <div className="absolute bottom-0 w-full border-t border-app-border p-4 text-white">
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
            </SheetContent>
          </Sheet>
          <h1 className="text-lg font-bold">
            Pizza<span className="text-brand-primary">Planet</span>
          </h1>
          <div className="w-10"></div>
        </div>
      </header>
    </div>
  )
}
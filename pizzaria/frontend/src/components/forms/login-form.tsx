"use client"
import { useActionState, useEffect } from "react"
import { loginAction } from "@/actions/auth"
import { useRouter } from "next/navigation"
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function LoginForm() {
    const [state, formAction, isPending] = useActionState(loginAction, null)
    const router = useRouter()
  
    // quando o state sofre alteração, o useEffect entra em ação e redireciona para o login.
    useEffect(() => {
      if (state?.success && state?.redirectTo) {
        router.replace(state.redirectTo)
      } else {
        console.log('logado!')
      }
    }, [state, router])
  return(
    <div>
      <Card className="bg-app-card border border-app-border w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="text-white text-center text-3xl sm:text-4xl font-bold">
            Pizza<span className="text-brand-primary">Planet</span>
          </CardTitle>
          <CardContent>
            <form className="space-y-4" action={formAction}>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email</Label>
                <Input
                  type="email"
                  required
                  id="name"
                  name="email"
                  placeholder="Digite seu email"
                  className="text-white bg-app-card border border-app-border"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white">Senha</Label>
                <Input
                  type="password"
                  required
                  id="password"
                  name="password"
                  placeholder="Digite sua senha"
                  className="text-white bg-app-card border border-app-border"
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-brand-primary text-white hover:bg-brand-primary"
              >
                { isPending ? 'Acessando' : 'Acessar' }
              </Button>
              {state?.error && (
                <div className="text-sm text-red-500 bg-red-50 p-3 rounded-md">
                  {state.error}
                </div>
              )}
              <p className="text-sm text-center text-gray-100">
                Não tem uma conta? faça o <Link href="/register" className="text-brand-primary font-semibold">cadastro</Link>.
              </p>
            </form>
          </CardContent>
        </CardHeader>
      </Card> 
    </div>
  )
}
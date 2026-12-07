import { requiredAdmin } from "@/actions/auth";
import { Sidebar } from "@/components/dashboard/sidebar"
import { MobileSidebar } from "@/components/dashboard/mobile-sidebar"

export const instant = false

// esse layout é apenas do /dashboard, tudo que está aqui, aplica apenas nele e em suas paginas filhas
export default async function DashboardLayout(
  { children } :
  { children:React.ReactNode }
) {

  const user = await requiredAdmin()

  return (
    <div className="flex h-screen overflow-hidden text-white">
      {/* sidebar desktop */}
      <Sidebar name={ user.name } />
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {/* header mobile */}
        <MobileSidebar />

        <main className="min-h-0 flex-1 overflow-y-auto bg-app-background">
          <div className="container max-w-full px-4 py-6">
            { children }
          </div>
        </main>
      </div>
    </div> 
  )
}

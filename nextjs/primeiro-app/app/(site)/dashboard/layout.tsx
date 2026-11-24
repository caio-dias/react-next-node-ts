//import type { ReactNode } from "react";

import Link from "next/link";

export const metadata = {
  title: "Pagina de dashboard",
  description: "pagina com o dashboard do site",
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <h3>Header do dashboard</h3><br/>
      <Link href="/dashboard/settings">Configurações</Link>
      <br />
      {children}
    </>
  );
}
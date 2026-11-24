// arquivo principal, precisa se chamar page.tsx

// para usar um componente como client side, precisa usar o "use client, na primeira linha".
// o next recomenda separar muito bem os componentes, deixando os server sides separados do client sides  

"use client"

import { useState } from "react"

export default function Contatos() {
  const [user, setUser] = useState("Usuario")

  return (
    <main>
      <h1>pagina de contatos</h1>
      <p>bem vindo a pagina de contatos { user }</p>
    </main>
  )
}

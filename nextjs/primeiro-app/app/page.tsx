import { OwnerRepo } from "@/app/components/ownerRepo" // usando client side component em um server side component
// arquivo principal, precisa se chamar page.tsx
// o next entende as pastas como nomes de rotas, e por padrão tudo é server side.

interface DataProps {
  id: number
  name: string
  full_name: string
  owner: {
    login: string
    id: number
    avatar_url: string
    url: string
  }
}

async function getData(): Promise<DataProps[]> {
  const response = await fetch("https://api.github.com/users/caio-dias/repos")

  if (!response.ok) {
    throw new Error(`Failed to fetch repositories: ${response.status}`)
  }

  return response.json()
}


// servidor só responde depois que os repositórios estiverem prontos
export const instant = false

export default async function Home() {
  const data = await getData()

  return (
    <main>
      <h1>pagina inicial</h1>
      <p>bem vindo a pagina inicial!</p>

      <h2>meus repositorios</h2>
      {data.map((item) => (
        <div key={item.id}>
          <strong>Repositorio: </strong>{item.name}
          <br />
          <OwnerRepo
            avatar_url={item.owner.avatar_url}
            name={item.owner.login}
          />
          <br />
        </div>
      ))}
    </main>
  )
}

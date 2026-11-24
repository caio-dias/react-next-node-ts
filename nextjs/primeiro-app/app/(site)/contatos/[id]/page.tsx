// nome da pasta entre [] mostra qual sera a url dinamica da sessao

interface PageDetailsProps {
  params: Promise<{
    id: string, // sempre a chave será o nome do valor recebido como parametro da url
  }>
}

export default async function ContatosId({ params }: PageDetailsProps) {
  const { id } = await params

  return (
    <div>
      <h1>pagina com parametro {id} dinamico na url</h1>
    </div>
  )
}
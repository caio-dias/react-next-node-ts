import Link from "next/link"

export default function Header() {
  return (
    <header>
      <Link href="/">Home</Link><br/>
      <Link href="/contatos">Contatos</Link><br/>
      <Link href="/dashboard">Dashboard</Link><br/>
      <hr></hr>
    </header>
  )
}
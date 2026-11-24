"use client"
import Image from "next/image"
import { useState } from "react"

interface OwnerRepoProps {
  avatar_url: string
  name: string
}

export function OwnerRepo({ avatar_url, name }: OwnerRepoProps) {
  const [show, setShow] = useState(false)
  
  return (
    <div>
      { show && (
        <>
          <Image
            src={avatar_url}
            width={24}
            height={24}
            alt="foto do usuario"
          />&nbsp;
          <strong>{name}</strong>
          <br/>
        </>
      )}

      <button onClick={ () => setShow(!show)}>
        { show ? 'Ocultar autor' : 'Mostrar autor'}
      </button>
    </div>
  )
}
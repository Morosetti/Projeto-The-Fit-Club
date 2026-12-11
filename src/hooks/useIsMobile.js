import { useEffect, useState } from 'react'

// Mesmo limite dos @media (max-width: 768px) do CSS.
const query = '(max-width: 768px)'

// Diz se a tela está no tamanho de celular e atualiza ao girar o aparelho ou redimensionar a janela.
export function useIsMobile() {
  const [mobile, setMobile] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMobile(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return mobile
}

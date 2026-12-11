import { scroller } from 'react-scroll'

// Rola suavemente até a seção com esse id, igual aos links do menu.
export const scrollTo = (id) => scroller.scrollTo(id, { smooth: true })

import { createContext, useContext } from 'react'
import { webForCase, type Web } from '../data/web'

/**
 * Internet widoczny w tej chwili: tło miasta, wypełniacze oraz sprawa w toku z jej `related`
 * (src/data/web/index.ts). Ustawia go GameProvider; poza grą widać samo tło.
 */
export const WebContext = createContext<Web>(webForCase(null))

export const useWeb = () => useContext(WebContext)

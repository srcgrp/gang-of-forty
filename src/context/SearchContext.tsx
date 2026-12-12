import { createContext, useContext } from 'react'

export const SearchContext = createContext({
  query: '',
  setQuery: (_value: string) => {},
})

export function useSearchContext() {
  return useContext(SearchContext)
}

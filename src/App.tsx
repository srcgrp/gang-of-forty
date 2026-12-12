import type { ReactNode } from 'react'
import { useState } from 'react'
import { Outlet, useRouterState } from '@tanstack/react-router'
import Header from './components/Header'
import PageLayout from './components/PageLayout'
import LoadingContent from './components/LoadingContent'
import CartPanel from './components/CartPanel'
import CartToast from './components/CartToast'
import { CatalogContext } from './context/CatalogContext'
import { useCatalog } from './hooks/useCatalog'
import { useCartStore } from './hooks/useCartStore'
import { useDocumentTitle } from './hooks/useDocumentTitle'
import HeroBanner from './components/HeroBanner'
import { SearchContext } from './context/SearchContext'

export default function App(): ReactNode {
  const catalogState = useCatalog()
  const [searchQuery, setSearchQuery] = useState('')
  const currentPath = useRouterState({ select: (state) => state.location.pathname })
  const cartItemCount = useCartStore((state) => state.itemCount)
  useDocumentTitle(cartItemCount)

  const isReady = catalogState.status === 'success'
  const mainContent = isReady ? (
    <CatalogContext.Provider value={catalogState.data}>
      <Outlet />
      <CartPanel products={catalogState.data.products} />
    </CatalogContext.Provider>
  ) : (
    <>
      {currentPath === '/' && catalogState.status === 'loading' && <HeroBanner />}
      <LoadingContent
        status={catalogState.status === 'error' ? 'error' : 'loading'}
        errorMessage={catalogState.status === 'error' ? catalogState.message : undefined}
      />
    </>
  )

  return (
    <>
    <SearchContext.Provider value={{ query: searchQuery, setQuery: setSearchQuery }}>
      <PageLayout
        header={
          <Header
            cartCount={catalogState.dataReady ? cartItemCount : 0}
            categories={catalogState.categories}
          />
        }
        mainContent={mainContent}
        showFooter={isReady}
      />
    </SearchContext.Provider>
    <CartToast />
    </>
  )
}

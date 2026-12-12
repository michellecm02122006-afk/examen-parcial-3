import { useEffect, useState } from "react"
import { Spinner } from "./components/atoms/Spinner"
import { Pagination } from "./components/molecules/Pagination"
import { Carousel } from "./components/organisms/Carousel"
import { Footer } from "./components/organisms/Footer"
import { Header } from "./components/organisms/Header"
import { ProductContainer } from "./features/products/components/ProductContainer"
import { getProducts } from "./features/products/services/products.service"
import type { ProductsResponse } from "./features/products/types"
import { getBrands } from "./features/brands/services/brands.service"
import type { BrandsResponse } from "./features/brands/types"

const pageSize = 10
const brandPageSize = 10

function App() {
  const [page, setPage] = useState(1)
  const [response, setResponse] = useState<ProductsResponse | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [brandPage, setBrandPage] = useState(1)
  const [brandResponse, setBrandResponse] = useState<BrandsResponse | null>(null)
  const [isBrandLoading, setIsBrandLoading] = useState(true)
  const [hasBrandError, setHasBrandError] = useState(false)

  useEffect(() => {
    let ignoreResult = false

    async function loadProducts() {
      try {
        const data = await getProducts(page, pageSize)

        if (!ignoreResult) {
          setResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsLoading(false)
        }
      }
    }

    void loadProducts()
    return () => {
      ignoreResult = true
    }
  }, [page])

  useEffect(() => {
    let ignoreResult = false

    async function loadBrands() {
      try {
        const data = await getBrands(brandPage, brandPageSize)

        if (!ignoreResult) {
          setBrandResponse(data)
        }
      } catch {
        if (!ignoreResult) {
          setHasBrandError(true)
        }
      } finally {
        if (!ignoreResult) {
          setIsBrandLoading(false)
        }
      }
    }

    void loadBrands()
    return () => {
      ignoreResult = true
    }
  }, [brandPage])

  function changePage(nextPage: number) {
    setIsLoading(true)
    setHasError(false)
    setPage(nextPage)
  }

  function changeBrandPage(nextPage: number) {
    setIsBrandLoading(true)
    setHasBrandError(false)
    setBrandResponse(null)
    setBrandPage(nextPage)
  }

  const totalPages = response ? Math.ceil(response.count / response.limit) : 0
  const slides = response?.data.flatMap(({ id, name, imageUrl }) => (
    imageUrl?.trim() ? [{ id, title: name, imageUrl }] : []
  )) ?? []

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-slate-900">
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8">
        <h1 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl">Productos</h1>

        {isLoading && <Spinner label="Cargando productos…" />}
        {!isLoading && hasError && (
          <p role="alert" className="text-red-700">No se pudieron cargar los productos.</p>
        )}
        {!isLoading && !hasError && response && (
          response.data.length > 0
            ? (
              <>
                <Carousel slides={slides} onSelect={(id) => document.getElementById(`product-${id}`)?.focus()} />
                <ProductContainer products={response.data} />
              </>
            )
            : <p role="status">No hay productos para mostrar.</p>
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          isLoading={isLoading}
          onPageChange={changePage}
        />

        <section aria-labelledby="brands-heading" className="mt-12">
          <h2 id="brands-heading" className="mb-6 text-3xl font-bold tracking-tight">Marcas</h2>
          {isBrandLoading && <Spinner label="Cargando marcas…" />}
          {!isBrandLoading && hasBrandError && (
            <p role="alert" className="text-red-700">No se pudieron cargar las marcas.</p>
          )}
          {!isBrandLoading && !hasBrandError && brandResponse && (
            brandResponse.brands.length > 0
              ? (
                <>
                  <Carousel
                    slides={brandResponse.brands.map(({ id, name, description }) => ({
                      id,
                      title: name,
                      description,
                    }))}
                  />
                  {brandResponse.totalPages > 1 && (
                    <Pagination
                      page={brandPage}
                      totalPages={brandResponse.totalPages}
                      isLoading={isBrandLoading}
                      onPageChange={changeBrandPage}
                    />
                  )}
                </>
              )
              : <p role="status">No hay marcas disponibles</p>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App

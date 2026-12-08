import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowRight, Handshake, Search, SearchX } from 'lucide-react'
import { Seo } from '@/components/seo/Seo'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { ProductGrid } from '@/components/product/ProductGrid'
import { PageHero } from '@/components/layout/PageHero'
import { DistributorCTA } from '@/components/cta/DistributorCTA'
import { getSeo } from '@/data/seo'
import { products } from '@/data/products'
import { categoryFilters, categorySections } from '@/data/categories'
import { IMAGES } from '@/data/images'
import { breadcrumbSchema, productListSchema } from '@/lib/structuredData'
import type { CategoryFilter, SortOption } from '@/types'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: 'popular', label: 'Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'alphabetical', label: 'Alphabetical' },
]

export default function Products() {
  const [searchParams] = useSearchParams()
  const [query, setQuery] = useState(searchParams.get('q') ?? '')
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [sort, setSort] = useState<SortOption>('popular')

  const jsonLd = useMemo(
    () => [
      productListSchema(products),
      breadcrumbSchema([
        { name: 'Home', path: '/' },
        { name: 'Products', path: '/products' },
      ]),
    ],
    [],
  )

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    let list = products.filter((product) => category === 'all' || product.category === category)

    if (term) {
      list = list.filter(
        (product) =>
          product.name.toLowerCase().includes(term) ||
          product.shortDescription.toLowerCase().includes(term),
      )
    }

    const sorted = [...list]
    switch (sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'alphabetical':
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        sorted.sort((a, b) => b.popularity - a.popularity)
    }
    return sorted
  }, [query, category, sort])

  const isFiltering = category !== 'all' || query.trim().length > 0

  return (
    <>
      <Seo {...getSeo('/products')} jsonLd={jsonLd} />

      <PageHero
        eyebrow="Our Products"
        title={
          <>
            Delicious Flavours.
            <br />
            <span className="serif-accent">Naturally Good.</span>
          </>
        }
        description="From creamy classics to exciting new tastes, there's a Vas Ice Yoghurt for everyone. Search, filter and build your order in seconds."
        image={IMAGES.hero}
        imageAlt="An assortment of Vas Ice Yoghurt bottles with fresh fruit"
        crumbs={[{ name: 'Products', path: '/products' }]}
        actions={
          <Button to="/become-a-distributor">
            <Handshake size={18} /> Become a Distributor
          </Button>
        }
      />

      <section className="section" id="catalogue">
        <div className="container">
          {/* Toolbar */}
          <div className="toolbar">
            <div className="toolbar__row">
              <div className="search">
                <Search size={18} aria-hidden="true" />
                <label className="visually-hidden" htmlFor="product-search">
                  Search for a product
                </label>
                <input
                  id="product-search"
                  className="input"
                  type="search"
                  placeholder="Search for a product..."
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                />
              </div>
            </div>

            <div className="toolbar__row toolbar__row--between">
              <div className="filters" role="group" aria-label="Filter by category">
                {categoryFilters.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    className="chip"
                    aria-pressed={category === filter.id}
                    onClick={() => setCategory(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              <div className="sort">
                <label htmlFor="product-sort">Sort by:</label>
                <select
                  id="product-sort"
                  className="select"
                  value={sort}
                  onChange={(event) => setSort(event.target.value as SortOption)}
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <p className="result-count" aria-live="polite">
              Showing {filtered.length} of {products.length} products
              {query.trim() ? ` for “${query.trim()}”` : ''}
            </p>
          </div>

          {/* Results */}
          <div style={{ marginTop: 34 }}>
            {filtered.length === 0 ? (
              <div className="empty">
                <span className="empty__icon" aria-hidden="true">
                  <SearchX size={30} />
                </span>
                <h2>No products found</h2>
                <p>
                  We couldn&apos;t find anything matching your search. Try a different flavour or
                  clear the filters.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setQuery('')
                    setCategory('all')
                  }}
                >
                  Clear filters
                </Button>
              </div>
            ) : isFiltering ? (
              <ProductGrid products={filtered} columns={3} />
            ) : (
              <div className="catalog">
                {categorySections.map((section) => {
                  const sectionProducts = filtered.filter(
                    (product) => product.category === section.id,
                  )
                  if (sectionProducts.length === 0) return null

                  return (
                    <section className="category-block" key={section.id}>
                      <Reveal className="category-block__intro">
                        <h2 className="category-block__title">{section.title}</h2>
                        <span className="category-block__divider" aria-hidden="true" />
                        <p>{section.blurb}</p>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setCategory(section.id)
                            document
                              .getElementById('catalogue')
                              ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                          }}
                        >
                          {section.cta} <ArrowRight size={16} />
                        </Button>
                      </Reveal>
                      <ProductGrid products={sectionProducts} columns={3} />
                    </section>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <Reveal>
            <DistributorCTA
              title="Buy in bulk or resell?"
              text="We supply retailers, supermarkets and distributors across Nigeria. Apply to become a Vas partner today."
            />
          </Reveal>
        </div>
      </section>
    </>
  )
}

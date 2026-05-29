
import React, { type JSX, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  fetchProducts,
  fetchProductsByCategory,
  fetchProductsByPrice,
  fetchCategories,
} from '../../redux/productSlice'

type SidebarProps = {
  priceRange: number[]
  onPriceRangeChange: (range: number[]) => void
  setCurrentPage: React.Dispatch<React.SetStateAction<number>>
  isMobile?: boolean
  setSortBy?: React.Dispatch<React.SetStateAction<string>>
}

export default function Sidebar({
  priceRange,
  onPriceRangeChange,
  setCurrentPage,
  isMobile = false,
  setSortBy,
}: SidebarProps): JSX.Element {

  const dispatch = useDispatch<any>()

  const {
    categories,
    categoriesLoading,
    activeCategory,
  } = useSelector((state: any) => state.products)

  useEffect(() => {
    dispatch(fetchCategories())
  }, [dispatch])

  const handleCategoryChange = (slug: string) => {

    setCurrentPage(1)

    if (slug === 'all') {
      dispatch(fetchProducts({}))
      setSortBy?.('popularity')
    } else {

      dispatch(
        fetchProductsByCategory({
          categorySlug: slug,
        })
      )

      setSortBy?.('popularity')
    }
  }

  const handlePriceChange = (newRange: number[]) => {

    onPriceRangeChange(newRange)

    dispatch(
      fetchProductsByPrice({
        price_min: newRange[0],
        price_max: newRange[1],
      })
    )
  }

  const clearFilters = () => {

    onPriceRangeChange([10, 500])

    setCurrentPage(1)

    setSortBy?.('popularity')

    dispatch(
      fetchProducts({
        limit: 100,
        offset: 0,
      })
    )
  }

  return (
    <aside
      className={`flex-shrink-0 ${
        isMobile
          ? 'w-full block'
          : 'w-56 hidden lg:block'
      }`}
    >

  
      <div className="mb-8">

        <h3 className="text-sm font-semibold text-gray-900 mb-4">
          Categories
        </h3>

        {categoriesLoading ? (

          <p className="text-sm text-gray-400">
            Loading...
          </p>

        ) : (

          <ul className="space-y-2">

            
            <li>

              <button
                onClick={() => handleCategoryChange('all')}
                className={`w-full text-left text-sm font-medium transition-all duration-200 px-3 py-2 rounded-lg ${
                  !activeCategory
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }`}
              >

                All Categories

              </button>

            </li>

            {categories.map((category: any) => (

              <li key={category.id}>

                <button
                  onClick={() =>
                    handleCategoryChange(category.slug)
                  }
                  className={`w-full text-left text-sm font-medium transition-all duration-200 px-3 py-2 rounded-lg ${
                    activeCategory === category.slug
                      ? 'text-blue-600 bg-blue-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >

                  {category.name}

                </button>

              </li>

            ))}

          </ul>
        )}
      </div>

  
      <div className="border-t border-gray-200 pt-6">

        <div className="flex items-center justify-between mb-4">

          <h3 className="text-sm font-semibold text-gray-900">
            Filters
          </h3>

          <button
            onClick={clearFilters}
            className="text-sm text-blue-600 hover:text-blue-700 transition-colors"
          >

            Clear all

          </button>

        </div>

    
        <div className="mb-6">

          <h4 className="text-sm font-medium text-gray-900 mb-3">
            Price Range
          </h4>

          <div className="relative pt-1">

            <input
              type="range"
              min="10"
              max="500"
              value={priceRange[1]}
              onChange={(
                e: React.ChangeEvent<HTMLInputElement>
              ) =>
                handlePriceChange([
                  priceRange[0],
                  parseInt(e.target.value),
                ])
              }
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />

            <div className="flex items-center gap-1 mt-2">

              <span className="text-sm text-gray-600">

                ${priceRange[0]} - ${priceRange[1]}

              </span>

            </div>

          </div>

        </div>
      </div>
    </aside>
  )
}


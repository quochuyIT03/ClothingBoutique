import React, { useEffect, useState, useMemo } from "react"
import { useParams } from "react-router-dom"
import ProductCard from "../components/Products/ProductCard"

const PRODUCTS_PER_PAGE = 8

const Category = () => {
  const { type } = useParams()
  // const backendUrl = import.meta.env.VITE_BACKEND_URL
  const [products, setProducts] = useState([])
  const [sortOption, setSortOption] = useState("newest")
  const [maxPrice, setMaxPrice] = useState(0)
  const [currentPage, setCurrentPage] = useState(1)

  // const getProductsData = async() =>{
  //   try {
  //     const response = await axios.get(backendUrl + '/api/product/list')
  //     if(response.data.success){
  //       setProducts(response.data.products)
  //     }else{
  //       toast.error(response.data.message)
  //     }
  //   } catch (error) {
  //     console.log(error)
  //     toast.error(error.message)
  //   }
  // }
  // ===== TEST DATA =====
  useEffect(() => {
    const fakeProducts = [
      {
        _id: "1",
        name: "Oversized T-Shirt",
        price: 29,
        oldPrice: 39,
        image:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
        category: "men",
      },
      {
        _id: "2",
        name: "Basic Hoodie",
        price: 49,
        image:
          "https://images.unsplash.com/photo-1618354691373-d851c5c3a990",
        category: "men",
      },
      {
        _id: "3",
        name: "Women Crop Top",
        price: 25,
        oldPrice: 35,
        image:
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c",
        category: "women",
      },
      {
        _id: "4",
        name: "Men T-Shirt",
        price: 35,
        oldPrice: 45,
        image:
          "https://picsum.photos/200?random=1",
        category: "men",
      },
    ]

    const filtered = fakeProducts.filter(
      (p) => p.category === type
    )

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProducts(filtered)
    setCurrentPage(1)

    if (filtered.length > 0) {
      const highest = Math.max(
        ...filtered.map((p) => p.price)
      )
      setMaxPrice(highest)
    } else {
      setMaxPrice(0)
    }
  }, [type])

  // ===== FILTER + SORT =====
  const processedProducts = useMemo(() => {
    let filtered = products.filter(
      (p) => p.price <= maxPrice
    )

    if (sortOption === "low") {
      filtered = [...filtered].sort(
        (a, b) => a.price - b.price
      )
    }

    if (sortOption === "high") {
      filtered = [...filtered].sort(
        (a, b) => b.price - a.price
      )
    }

    if (sortOption === "newest") {
      filtered = [...filtered].sort(
        (a, b) => Number(b._id) - Number(a._id)
      )
    }

    return filtered
  }, [products, sortOption, maxPrice])

  // ===== PAGINATION =====
  const totalPages = Math.ceil(
    processedProducts.length / PRODUCTS_PER_PAGE
  )

  const displayedProducts = processedProducts.slice(
    (currentPage - 1) * PRODUCTS_PER_PAGE,
    currentPage * PRODUCTS_PER_PAGE
  )

  return (
    <div className="container mx-auto px-6 py-10">

      {/* ===== BANNER ===== */}
      <div className="mb-10 bg-gray-100 rounded-2xl p-10 text-center">
        <h1 className="text-4xl font-bold capitalize">
          {type} Collection
        </h1>
        <p className="text-gray-600 mt-2">
          Discover the latest trends for {type}
        </p>
      </div>

      {/* ===== FILTER BAR ===== */}
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4">

        {/* Max Price */}
        <div>
          <label className="mr-2 font-medium">
            Max Price:
          </label>
          <input
            type="number"
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(Number(e.target.value))
            }
            className="border p-2 rounded-lg w-40"
          />
        </div>

        {/* Sort */}
        <div>
          <select
            value={sortOption}
            onChange={(e) =>
              setSortOption(e.target.value)
            }
            className="border p-2 rounded-lg"
          >
            <option value="newest">Newest</option>
            <option value="low">Price: Low → High</option>
            <option value="high">Price: High → Low</option>
          </select>
        </div>
      </div>

      {/* ===== PRODUCT GRID ===== */}
      {displayedProducts.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          No products found
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayedProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      )}

      {/* ===== PAGINATION ===== */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-12 space-x-3">
          {[...Array(totalPages)].map((_, index) => (
            <button
              key={index}
              onClick={() =>
                setCurrentPage(index + 1)
              }
              className={`px-4 py-2 rounded-lg ${
                currentPage === index + 1
                  ? "bg-black text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default Category

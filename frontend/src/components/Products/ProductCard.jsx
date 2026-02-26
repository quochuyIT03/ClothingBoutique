import React from "react"
import { Link } from "react-router-dom"

const ProductCard = ({ product }) => {
  const image =
    product.image || product.images?.[0] || "/fallback.jpg"

  return (
    <div className="group bg-white rounded-lg overflow-hidden shadow hover:shadow-md transition">

      <Link to={`/product/${product._id}`}>
        <img
          src={image}
          alt={product.name}
          className="w-full h-72 object-cover group-hover:scale-105 transition"
        />
      </Link>

      <div className="p-4">
        <h3 className="text-sm font-medium line-clamp-2">
          {product.name}
        </h3>

        <div className="flex gap-2 mt-2">
          <span className="font-bold">${product.price}</span>

          {product.oldPrice && (
            <span className="line-through text-gray-400">
              ${product.oldPrice}
            </span>
          )}
        </div>

        <button className="w-full mt-3 bg-black text-white py-2 text-sm">
          Add to cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard

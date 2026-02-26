import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const selectedProduct = {
    name: "jacket",
    price: 150,
    originalPrice: 160,
    description: "or state management, we'll implement Redux Toolkit along with Thunk to efficiently asynchronous using JSON web token. For uploading images we'll use cloudinary image API. For payments, we will use PayPal payment gateway.",
    brand: "dasddas",
    material: "dsadadaad",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["Red", "Blue", "White"],
    images: [
        { url: "https://picsum.photos/500/500?/random=1", altText: "img1" },
        { url: "https://picsum.photos/500/500?/random=2", altText: "img2" },
        { url: "https://picsum.photos/500/500?/random=3", altText: "img3" },
    ]
}

const ProductDetails = () => {
    const navigate = useNavigate()

    const [mainImage, setMainImage] = useState(selectedProduct?.images?.[0]?.url || "")
    const [selectedColor, setSelectedColor] = useState(null)
    const [selectedSize, setSelectedSize] = useState(null)
    const [quantity, setQuantity] = useState(1)

    const handleAddToCart = () => {
        if (!selectedColor || !selectedSize) {
            alert("Please select color and size")
            return
        }

        const cartItem = {
            id: Date.now(),
            name: selectedProduct.name,
            price: selectedProduct.price,
            image: mainImage,
            selectedColor,
            selectedSize,
            quantity
        }

        const existingCart = JSON.parse(localStorage.getItem("cart")) || []
        localStorage.setItem("cart", JSON.stringify([...existingCart, cartItem]))

        navigate("/cart")
    }

    return (
        <div className="p-6">
            <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg">
                <div className="flex flex-col md:flex-row">

                    {/* LEFT THUMBNAILS */}
                    <div className="hidden md:flex flex-col space-y-4 mr-6">
                        {selectedProduct.images.map((image, index) => (
                            <img
                                key={index}
                                src={image.url}
                                alt={image.altText}
                                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border 
                                ${mainImage === image.url ? "border-black" : "border-gray-300"}`}
                                onClick={() => setMainImage(image.url)}
                            />
                        ))}
                    </div>

                    {/* MAIN IMAGE */}
                    <div className="md:w-1/2">
                        <img
                            src={mainImage}
                            alt=""
                            className="w-full h-auto object-cover rounded-lg mb-4"
                        />
                    </div>

                    {/* RIGHT SIDE */}
                    <div className="md:w-1/2 md:ml-10">

                        <h1 className="text-2xl md:text-3xl font-semibold mb-2">
                            {selectedProduct.name}
                        </h1>

                        <p className="text-lg text-gray-600 line-through">
                            ${selectedProduct.originalPrice}
                        </p>

                        <p className="text-xl text-black font-bold mb-4">
                            ${selectedProduct.price}
                        </p>

                        <p className="text-gray-600 mb-6">
                            {selectedProduct.description}
                        </p>

                        {/* COLOR */}
                        <div className="mb-6">
                            <p className="font-medium">Color:</p>
                            <div className="flex gap-3 mt-2">
                                {selectedProduct.colors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`w-8 h-8 rounded-full border-2 
                                        ${selectedColor === color ? "border-black" : "border-gray-300"}`}
                                        style={{ backgroundColor: color.toLowerCase() }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* SIZE */}
                        <div className="mb-6">
                            <p className="font-medium">Size:</p>
                            <div className="flex gap-3 mt-2">
                                {selectedProduct.sizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 rounded border 
                                        ${selectedSize === size ? "bg-black text-white" : "bg-white"}`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* QUANTITY */}
                        <div className="mb-6">
                            <p className="font-medium">Quantity:</p>
                            <div className="flex items-center gap-4 mt-2">
                                <button
                                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                                    className="px-3 py-1 bg-gray-200 rounded"
                                >
                                    -
                                </button>

                                <span className="text-lg font-medium">{quantity}</span>

                                <button
                                    onClick={() => setQuantity(prev => prev + 1)}
                                    className="px-3 py-1 bg-gray-200 rounded"
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        {/* ADD TO CART */}
                        <button
                            onClick={handleAddToCart}
                            className="bg-black text-white py-3 px-6 rounded w-full"
                        >
                            ADD TO CART
                        </button>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductDetails

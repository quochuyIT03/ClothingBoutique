import React from 'react'
import {RiDeleteBin3Line} from "react-icons/ri"
const CartContents = () => {
    const cartProducts = [
        {
            productId: 1, 
            name: "Áo thun",
            size: "L", 
            color: "Đỏ",
            quantity: 1,
            price: 500000,
            image: "https://picsum.photos/200?random=1"
        },
        {
            productId: 2, 
            name: "Áo thun",
            size: "XL", 
            color: "Xanh",
            quantity: 1,
            price: 520000,
            image: "https://picsum.photos/200?random=1"
        }
    ]
  return (
    <div>
        {
            cartProducts.map((product, index) => (
                <div key={index} className="flex items-start justify-between py-4 border-b">
                    <div className="flex items-start">
                        <img src={product.image} 
                             alt={product.name} 
                             className="w-20 h-24 object-cover mr-4 rounded" />
                    
                    <div>
                        <h3>{product.name}</h3>
                        <p className="text-sm text-gray-500">Kích thước: {product.size} | Màu: {product.color}</p>
                        <div className="flex items-center mt-2"> 
                            <button className="border rounded px-2 py-1 text-xl font-medium"> + </button>
                            <span className="mx-4">{product.quantity}</span>
                            <button className="border rounded px-2 py-1 text-xl font-medium"> - </button>
                        </div>
                       
                    </div>
                    </div>
                    <div>
                         <p className="text-sm text-black font-medium"> Giá: {product.price.toLocaleString()} VND</p>
                        <button className="flex justify-end mt-2 ml-auto">
                            <RiDeleteBin3Line className="h-6 w-5 mt-2 text-red-600"/> 
                        </button>
                    </div>
                    
                </div>
                
            ))
        }
    </div>
  )
}

export default CartContents
import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
const Cart = () => {
    const navigate = useNavigate()
  const [cart, setCart] = useState([])

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || []
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCart(storedCart)
  }, [])

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  const increaseQty = (index) => {
    const updated = [...cart]
    updated[index].quantity += 1
    setCart(updated)
  }

  const decreaseQty = (index) => {
    const updated = [...cart]
    if (updated[index].quantity > 1) {
      updated[index].quantity -= 1
      setCart(updated)
    }
  }

  const removeItem = (index) => {
    const updated = cart.filter((_, i) => i !== index)
    setCart(updated)
  }

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  )

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-3 gap-6">

        {/* LEFT SIDE */}
        <div className="col-span-2 bg-white rounded-lg shadow p-6">

          <h2 className="text-xl font-bold mb-4">
            GIỎ HÀNG CỦA BẠN
          </h2>

          <div className="bg-green-600 text-white text-center py-2 rounded mb-4">
            Đơn hàng được miễn phí vận chuyển
          </div>

          {/* Table header */}
         <div className="flex justify-between font-semibold border-b pb-3">
            <div className="w-2/5">THÔNG TIN SẢN PHẨM</div>
            <div className="w-1/5 text-center">ĐƠN GIÁ</div>
            <div className="w-1/5 text-center">SỐ LƯỢNG</div>
            <div className="w-1/5 text-right">THÀNH TIỀN</div>
        </div>

          {/* Products */}
          {cart.map((item, index) => (
            <div
              key={index}
              className="grid grid-cols-4 items-center border-b py-6"
            >
              {/* Product info */}
              <div className="col-span-2 flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded"
                />
                <div>
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    Size: {item.selectedSize}
                  </p>
                  <button
                    onClick={() => removeItem(index)}
                    className="text-red-500 text-sm mt-1"
                  >
                    Xóa
                  </button>
                </div>
              </div>

              {/* Price */}
              <div className="text-red-600 font-semibold">
                {item.price.toLocaleString()}₫
              </div>

              {/* Quantity */}
              <div className="flex items-center">
                <button
                  onClick={() => decreaseQty(index)}
                  className="border px-3 py-1"
                >
                  -
                </button>
                <span className="px-4">{item.quantity}</span>
                <button
                  onClick={() => increaseQty(index)}
                  className="border px-3 py-1"
                >
                  +
                </button>
              </div>
            </div>
          ))}

          {/* Total */}
          <div className="flex justify-between items-center mt-6">
            <p className="text-lg font-semibold">
              TỔNG TIỀN:
            </p>
            <p className="text-red-600 text-xl font-bold">
              {totalPrice.toLocaleString()}₫
            </p>
          </div>

          <button onClick={() => navigate("/payment")} className="w-full bg-red-600 text-white py-3 rounded mt-4 font-semibold">
            TIẾN HÀNH THANH TOÁN
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div className="bg-white rounded-lg shadow p-6 h-fit">
          <h3 className="text-lg font-semibold mb-4">
            Thời gian giao hàng
          </h3>

          <input
            type="date"
            className="w-full border p-2 mb-3 rounded"
          />

          <select className="w-full border p-2 rounded">
            <option>Chọn thời gian</option>
            <option>8h - 12h</option>
            <option>13h - 17h</option>
            <option>18h - 21h</option>
          </select>
        </div>

      </div>
    </div>
  )
}

export default Cart

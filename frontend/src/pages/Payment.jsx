import React from 'react'

const Payment = () => {
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Thanh toán</h1>

      <div className="bg-white p-6 rounded-lg shadow-md max-w-xl">
        <p className="mb-4">Vui lòng nhập thông tin thanh toán của bạn.</p>

        <input
          type="text"
          placeholder="Họ và tên"
          className="w-full border p-2 mb-4 rounded"
        />

        <input
          type="text"
          placeholder="Số điện thoại"
          className="w-full border p-2 mb-4 rounded"
        />

        <input
          type="text"
          placeholder="Địa chỉ giao hàng"
          className="w-full border p-2 mb-4 rounded"
        />

        <button className="w-full bg-black text-white py-3 rounded-lg">
          Xác nhận thanh toán
        </button>
      </div>
    </div>
  )
}

export default Payment
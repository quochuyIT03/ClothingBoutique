import { useState, useEffect } from "react"

const AdminProducts = () => {
  const [products, setProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("admin_products")) || []
  })

  const [showModal, setShowModal] = useState(false)
  const [isEdit, setIsEdit] = useState(false)

  const [newProduct, setNewProduct] = useState({
    id: null,
    name: "",
    price: "",
    stock: "",
    image: ""
  })

  useEffect(() => {
    localStorage.setItem("admin_products", JSON.stringify(products))
  }, [products])

  // ================= HANDLE IMAGE =================
  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onloadend = () => {
      setNewProduct({ ...newProduct, image: reader.result })
    }
    reader.readAsDataURL(file)
  }

  // ================= ADD / UPDATE =================
  const handleSave = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.stock) return

    if (isEdit) {
      setProducts(
        products.map((p) =>
          p.id === newProduct.id ? newProduct : p
        )
      )
    } else {
      setProducts([
        ...products,
        {
          ...newProduct,
          id: Date.now(),
          price: Number(newProduct.price),
          stock: Number(newProduct.stock)
        }
      ])
    }

    setNewProduct({
      id: null,
      name: "",
      price: "",
      stock: "",
      image: ""
    })
    setShowModal(false)
    setIsEdit(false)
  }

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id))
  }

  const handleEdit = (product) => {
    setNewProduct(product)
    setIsEdit(true)
    setShowModal(true)
  }

  return (
    <div className="p-8">
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Products</h1>

        <button
          onClick={() => {
            setShowModal(true)
            setIsEdit(false)
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl shadow transition"
        >
          + Add Product
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b text-gray-500 text-sm uppercase">
              <th className="py-4 text-left w-1/5">Image</th>
              <th className="py-4 text-left w-1/4">Product Name</th>
              <th className="py-4 text-center w-1/5">Price</th>
              <th className="py-4 text-center w-1/5">Stock</th>
              <th className="py-4 text-center w-1/5">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-12 text-gray-400">
                  No products available
                </td>
              </tr>
            )}

            {products.map((p) => (
              <tr
                key={p.id}
                className="border-b hover:bg-gray-50 transition duration-200"
              >
                <td className="py-4">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                  ) : (
                    <div className="w-16 h-16 bg-gray-200 rounded-lg" />
                  )}
                </td>

                <td className="font-medium">{p.name}</td>

                <td className="text-center">
                  {Number(p.price).toLocaleString()} ₫
                </td>

                <td className="text-center">
                  {p.stock > 0 ? (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">
                      {p.stock}
                    </span>
                  ) : (
                    <span className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm">
                      Out
                    </span>
                  )}
                </td>

                <td className="text-center space-x-3">
                  <button
                    onClick={() => handleEdit(p)}
                    className="px-4 py-1 bg-yellow-100 text-yellow-700 rounded-lg hover:bg-yellow-200 transition"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-4 py-1 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl w-96 shadow-xl">
            <h2 className="text-xl font-bold mb-5">
              {isEdit ? "Edit Product" : "Add New Product"}
            </h2>

            {/* IMAGE PREVIEW */}
            {newProduct.image && (
              <img
                src={newProduct.image}
                alt="preview"
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
            )}

            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="mb-3"
            />

            <input
              placeholder="Product Name"
              className="w-full border p-2 mb-3 rounded-lg"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Price"
              className="w-full border p-2 mb-3 rounded-lg"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />

            <input
              type="number"
              placeholder="Stock"
              className="w-full border p-2 mb-4 rounded-lg"
              value={newProduct.stock}
              onChange={(e) =>
                setNewProduct({ ...newProduct, stock: e.target.value })
              }
            />

            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-lg border"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
              >
                {isEdit ? "Update" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminProducts

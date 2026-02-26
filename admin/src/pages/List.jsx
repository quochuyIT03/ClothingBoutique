import { useState, useEffect } from "react"
import axios from "axios"
import { toast } from "react-toastify"

const backendUrl = import.meta.env.VITE_BACKEND_URL

const List = ({ token }) => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)

  const [showModal, setShowModal] = useState(false)
  const [editData, setEditData] = useState(null)

  const [image1, setImage1] = useState(false)
  const [image2, setImage2] = useState(false)
  const [image3, setImage3] = useState(false)
  const [image4, setImage4] = useState(false)

  // ================= FETCH =================
  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await axios.get(backendUrl + "/api/product/list")

      if (res.data.success) {
        setProducts(res.data.products)
      } else {
        toast.error(res.data.message)
      }
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // ================= DELETE =================
  const removeProduct = async (id) => {
    const confirmRemove = window.confirm("Remove this product?")
    if (!confirmRemove) return

    try {
      const res = await axios.post(
        backendUrl + "/api/product/remove",
        { _id: id },
        { headers: { token } }
      )

      if (res.data.success) {
        toast.success(res.data.message)
        fetchProducts()
      } else {
        toast.error(res.data.message)
      }
    } catch (err) {
      toast.error(err.message)
    }
  }

  // ================= EDIT =================
  const handleEdit = (product) => {
    setEditData({
      ...product,
      sizes: product.sizes || []
    })

    setImage1(false)
    setImage2(false)
    setImage3(false)
    setImage4(false)

    setShowModal(true)
  }

  // ================= UPDATE =================
  const handleUpdate = async () => {
    try {
      const formData = new FormData()

      formData.append("name", editData.name)
      formData.append("description", editData.description || "")
      formData.append("price", editData.price)
      formData.append("category", editData.category)
      formData.append("subCategory", editData.subCategory || "")
      formData.append("sizes", JSON.stringify(editData.sizes || []))
      formData.append("bestseller", editData.bestseller || false)

      if (image1) formData.append("image1", image1)
      if (image2) formData.append("image2", image2)
      if (image3) formData.append("image3", image3)
      if (image4) formData.append("image4", image4)

      const res = await axios.post(
        `${backendUrl}/api/product/update/${editData._id}`,
        formData,
        { headers: { token } }
      )

      if (res.data.success) {
        toast.success("Updated thành công 🔥")
        setShowModal(false)
        fetchProducts()
      } else {
        toast.error(res.data.message)
      }
    } catch (err) {
      console.log(err)
      toast.error(err.message)
    }
  }

  return (
    <div className="p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Product Management</h1>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="py-4 px-6 text-left">Image</th>
              <th className="py-4 px-6 text-left">Name</th>
              <th className="py-4 px-6 text-center">Category</th>
              <th className="py-4 px-6 text-center">Price</th>
              <th className="py-4 px-6 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading && (
              <tr>
                <td colSpan="5" className="text-center py-10">
                  Loading...
                </td>
              </tr>
            )}

            {!loading &&
              products.map((p) => (
                <tr key={p._id} className="border-t">
                  <td className="py-4 px-6">
                    <img
                      src={p.image?.[0]}
                      className="w-14 h-14 object-cover rounded"
                    />
                  </td>

                  <td className="py-4 px-6">{p.name}</td>

                  <td className="py-4 px-6 text-center">
                    {p.category}
                  </td>

                  <td className="py-4 px-6 text-center text-blue-600">
                    {Number(p.price).toLocaleString()} ₫
                  </td>

                  <td className="py-4 px-6 text-center space-x-2">
                    <button
                      onClick={() => handleEdit(p)}
                      className="px-3 py-1 bg-yellow-200 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => removeProduct(p._id)}
                      className="px-3 py-1 bg-red-200 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* ================= MODAL ================= */}
      {showModal && editData && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center">
          <div className="bg-white p-6 rounded w-[600px] max-h-[90vh] overflow-y-auto">

            <h2 className="text-xl font-bold mb-4">Update Product</h2>

            {/* IMAGE */}
            <div className="flex gap-3 mb-4">
              {[image1, image2, image3, image4].map((img, i) => (
                <label key={i}>
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) => {
                      const setter = [setImage1, setImage2, setImage3, setImage4][i]
                      setter(e.target.files[0])
                    }}
                  />

                  <div className="w-20 h-20 border">
                    {img ? (
                      <img src={URL.createObjectURL(img)} />
                    ) : editData.image?.[i] ? (
                      <img  src={editData.image[i]} />
                    ) :  <div className="w-full h-full flex items-center justify-center text-sm text-gray-500">+</div>
                    }
                  </div>
                </label>
              ))}
            </div>

            <input
              className="w-full border p-2 mb-2"
              value={editData.name}
              onChange={(e) => setEditData({...editData, name: e.target.value})}
            />

            <textarea
              className="w-full border p-2 mb-2"
              value={editData.description || ""}
              onChange={(e) => setEditData({...editData, description: e.target.value})}
            />

            <input
              className="w-full border p-2 mb-2"
              value={editData.price}
              onChange={(e) => setEditData({...editData, price: e.target.value})}
            />

            <div className="flex gap-2 mb-4">
              {["S","M","L","XL"].map(size => (
                <button
                  key={size}
                  onClick={() => {
                    const newSizes = editData.sizes.includes(size)
                      ? editData.sizes.filter(s => s !== size)
                      : [...editData.sizes, size]

                    setEditData({...editData, sizes: newSizes})
                  }}
                  className={`px-2 py-1 border ${
                    editData.sizes.includes(size) && "bg-black text-white"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-3">
              <button onClick={() => setShowModal(false)}>Cancel</button>

              <button
                onClick={handleUpdate}
                className="bg-blue-500 text-white px-4 py-2"
              >
                Update
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  )
}

export default List

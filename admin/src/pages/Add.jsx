import React, { useState } from "react"
import axios from "axios"
import { backendUrl } from "../App"
import { toast } from "react-toastify"

const Add = ({ token }) => {

  const [image1, setImage1] = useState(false)
  const [image2, setImage2] = useState(false)
  const [image3, setImage3] = useState(false)
  const [image4, setImage4] = useState(false)

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [price, setPrice] = useState("")
  const [category, setCategory] = useState("Men")
  const [subCategory, setSubCategory] = useState("")
  const [sizes, setSizes] = useState([])
  const [bestseller, setBestseller] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSizeToggle = (size) => {
    if (sizes.includes(size)) {
      setSizes(sizes.filter(item => item !== size))
    } else {
      setSizes([...sizes, size])
    }
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault()

    try {
      setLoading(true)

      const formData = new FormData()

      formData.append("name", name)
      formData.append("description", description)
      formData.append("price", price)
      formData.append("category", category)
      formData.append("subCategory", subCategory)
      formData.append("sizes", JSON.stringify(sizes))
      formData.append("bestseller", bestseller)

      if (image1) formData.append("image1", image1)
      if (image2) formData.append("image2", image2)
      if (image3) formData.append("image3", image3)
      if (image4) formData.append("image4", image4)


      const response = await axios.post(
        backendUrl + "/api/product/add",
        formData,
        {
          headers: { token }
        }
      )

      if (response.data.success) {
        toast.success("Product Added Successfully 🎉")

        // Reset form
        setName("")
        setDescription("")
        setPrice("")
        setSubCategory("")
        setSizes([])
        setBestseller(false)
        setImage1(false)
        setImage2(false)
        setImage3(false)
        setImage4(false)

      } else {
        toast.error(response.data.message)
      }

    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }



  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col gap-4 w-full max-w-3xl">

      {/* Upload Images */}
      <div>
        <p className="mb-2 font-semibold">Upload Images (Max 4)</p>
        <div className="flex gap-4 flex-wrap">

          {[image1, image2, image3, image4].map((img, index) => (
            <label key={index} className="cursor-pointer">
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const setter = [setImage1, setImage2, setImage3, setImage4][index]
                  setter(e.target.files[0])
                }}
              />
              <div className="w-24 h-24 border rounded flex items-center justify-center overflow-hidden">
                {img ? (
                  <img
                    src={URL.createObjectURL(img)}
                    alt=""
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <span className="text-sm text-gray-400">+</span>
                )}
              </div>
            </label>
          ))}

        </div>
      </div>

      {/* Product Name */}
      <input
        type="text"
        placeholder="Product Name"
        className="border p-2 rounded"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      {/* Description */}
      <textarea
        placeholder="Description"
        className="border p-2 rounded"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      {/* Price */}
      <input
        type="number"
        placeholder="Price"
        className="border p-2 rounded"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      {/* Category */}
      <select
        className="border p-2 rounded"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Men">Men</option>
        <option value="Women">Women</option>
        <option value="Kids">Kids</option>
      </select>

      {/* SubCategory */}
      <input
        type="text"
        placeholder="Sub Category"
        className="border p-2 rounded"
        value={subCategory}
        onChange={(e) => setSubCategory(e.target.value)}
        required
      />

      {/* Sizes */}
      <div>
        <p className="mb-2 font-semibold">Sizes</p>
        <div className="flex gap-2 flex-wrap">
          {["S", "M", "L", "XL", "XXL"].map((size) => (
            <button
              type="button"
              key={size}
              onClick={() => handleSizeToggle(size)}
              className={`px-3 py-1 border rounded ${
                sizes.includes(size) ? "bg-black text-white" : ""
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Bestseller */}
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={bestseller}
          onChange={() => setBestseller(!bestseller)}
        />
        Add to Bestseller
      </label>

      {/* Submit */}
      <button
        type="submit"
        className="bg-black text-white py-2 rounded"
        disabled={loading}
      >
        {loading ? "Adding..." : "Add Product"}
      </button>

    </form>
  )
}

export default Add

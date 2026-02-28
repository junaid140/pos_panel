import React, { useState, useRef, useEffect } from "react";
import { toast } from "react-toastify";
import { hadleApiError } from "../../utils/ErrorHandler";
import { addProduct } from "../../api/adminEndPoints";
import { AllCategories, AllProducts } from "../../api/receptionEndPoints";
import StockTable from "../../components/admin/StockTable";
import Loader from "../../components/dashbord/Loader";
import { AddCategories } from "../../components/admin/AddCategories";
import Select from "react-select";   // ✅ add this
import { useDispatch } from "react-redux";
import { setProducts } from "../../redux/ProductSlice";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState(null);   // react-select uses object
  const [subCategory, setSubCategory] = useState(null);
  const [productImage, setProductImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  const fileRef = useRef(null);
const dispatch =  useDispatch()
  const getAllProducts = async () => {
      try {
        const res = await AllProducts();
        dispatch(setProducts(res.data.data));
      } catch (err) {
        console.error(err.message);
      }
    };
  useEffect(() => {
    (async () => {
      try {
        const res = await AllCategories();
        setCategories(res?.data?.data || []);
      } catch (err) {
        hadleApiError(err);
      }
    })();
  }, []);

  // react-select options
  const categoryOptions = categories.map((c) => ({
    value: c._id,
    label: c.name
  }));

  const subCategoryOptions = category
    ? categories
        .find((c) => c._id === category.value)
        ?.subCategories.map((sc) => ({ value: sc, label: sc })) || []
    : [];

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("stock", stock);
      formData.append("category", category?.value || "");
      formData.append("subCategory", subCategory?.value || "");
      formData.append("discount", discount || 0);
      if (productImage) formData.append("productImage", productImage);

      await addProduct(formData);
      toast.success("Product added successfully!");

      // reset
      setName("");
      setPrice("");
      setDiscount("");
      setStock("");
      setCategory(null);
      setSubCategory(null);
      setProductImage(null);
      setPreview(null);
      getAllProducts()
if(fileRef.current){
        fileRef.current.value = ""
      }    } catch (err) {
      hadleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto scrollbar-hide p-4 md:p-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">
        {/* form */}
        <form
          onSubmit={handleAddProduct}
          className="bg-white shadow-md rounded-2xl p-6 w-full lg:w-4/12 flex flex-col gap-4"
        >
          <h2 className="font-bold text-2xl">Add Product</h2>

          {/* Name */}
          <label className="text-gray-600 text-sm font-medium">Name:</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="outline-none p-3 border border-gray-200 rounded-lg w-full focus:ring-2 focus:ring-orange-400"
            placeholder="Product name"
            required
          />

          {/* Price + Discount */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="text-gray-600 text-sm font-medium">
                Price:
              </label>
              <input
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                type="number"
                className="outline-none p-3 border border-gray-200 rounded-lg w-full focus:ring-2 focus:ring-orange-400"
                placeholder="Price"
                required
              />
            </div>
            <div className="flex-1">
              <label className="text-gray-600 text-sm font-medium">
                Discount (%):
              </label>
              <input
                type="number"
                className="outline-none p-3 border border-gray-200 rounded-lg w-full focus:ring-2 focus:ring-orange-400"
                value={discount}
                placeholder="discount"
                min={0}
                max={100}
                onChange={(e) => {
                  let val = e.target.value;
                  if (val === "") {
                    setDiscount("");
                    return;
                  }
                  const num = Math.max(0, Math.min(100, Number(val)));
                  setDiscount(num);
                }}
              />
            </div>
          </div>

          {/* Stock */}
          <label className="text-gray-600 text-sm font-medium">Stock:</label>
          <input
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            type="number"
            className="outline-none p-3 border border-gray-200 rounded-lg w-full focus:ring-2 focus:ring-orange-400"
            placeholder="Stock"
            required
          />

          {/* ✅ Category dropdown with react-select */}
          <label className="text-gray-600 text-sm font-medium">Category:</label>
          <Select
            classNames={{
    menuList: () =>
      "max-h-56 overflow-y-auto thin-scrollbar scrollbar-thumb-gray-400 scrollbar-track-gray-100",
  }}
            options={categoryOptions}
            value={category}
            placeholder="Select Category..."
            onChange={(option) => {
              setCategory(option);
              setSubCategory(null);
            }}
            styles={{
              control: (base) => ({
                ...base,
                borderRadius: "0.5rem",
                padding: "2px",
                borderColor: "#e5e7eb",
                "&:hover": { borderColor: "#fb923c" },
                boxShadow: "none",
              }),
            }}
          />

          {/* ✅ SubCategory dropdown with react-select */}
          <label className="text-gray-600 text-sm font-medium">SubCategory:</label>
          <Select
          classNames={{
    menuList: () =>
      "max-h-56 overflow-y-auto thin-scrollbar scrollbar-thumb-gray-400 scrollbar-track-gray-100",
  }}
            options={subCategoryOptions}
            value={subCategory}
            isDisabled={!category}
            placeholder={category ? "Select SubCategory..." : "Choose category first"}
            onChange={(option) => setSubCategory(option)}
            styles={{
              control: (base, state) => ({
                ...base,
                borderRadius: "0.5rem",
                padding: "2px",
                borderColor: state.isDisabled ? "#e5e7eb" : "#d1d5db",
                backgroundColor: state.isDisabled ? "#f9fafb" : "white",
                "&:hover": {
                  borderColor: state.isDisabled ? "#e5e7eb" : "#fb923c",
                },
                boxShadow: "none",
              }),
            }}
          />

          {/* Image */}
          <label className="text-gray-600 text-sm font-medium">
            Product Image:
          </label>
          <input
            ref={fileRef}
            onChange={(e) => setProductImage(e.target.files[0])}
            type="file"
            accept="image/*"
            className="cursor-pointer w-full text-sm border border-gray-200 rounded-lg 
                     file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 
                     file:bg-orange-100 file:text-orange-600 hover:file:bg-orange-200"
          />

          {/* Button */}
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg w-full md:w-1/2 self-start transition">
            {loading ? "+Adding..." : "+Add Product"}
          </button>
        </form>

        {/* Stock table */}
        <div className="flex-1 mb-12">
          <h3 className="text-xl font-semibold mb-4">Products (StockTable)</h3>
          <div className="bg-white rounded-lg p-4 overflow-x-auto">
            <StockTable getAllProducts={getAllProducts} />
          </div>
        </div>
      </div>
    </div>
  );
}
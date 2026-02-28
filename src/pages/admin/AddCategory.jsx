import React, { useEffect, useState, useRef } from "react";
import { toast } from "react-toastify";
import { hadleApiError } from "../../utils/ErrorHandler";
import { AllCategories } from "../../api/receptionEndPoints";
import { createCategory, deleteCategory, updateCategory  } from "../../api/adminEndPoints";
import { FaTimes } from "react-icons/fa";
import Loader from "../../components/dashbord/Loader";

export default function CategoryPage() {
  const [categories, setCategories] = useState([]);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [categoryImage, setCategoryImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  // Edit mode state
  const [editMode, setEditMode] = useState(false);
  const [editCategoryId, setEditCategoryId] = useState(null);

  const fileRef = useRef(null);

  // Fetch categories
  const fetchCategories = async () => {
    try {
      const res = await AllCategories();
      setCategories(res?.data?.data || []);
    } catch (err) {
      hadleApiError(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle image
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setCategoryImage(file);
    setPreview(file ? URL.createObjectURL(file) : null);
  };

  const clearImage = () => {
    setCategoryImage(null);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  // Save category (Add or Edit)
  const handleSaveCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return toast.error("Category name required");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", newCategory.trim());
      if (categoryImage) formData.append("categoryImage", categoryImage);

      if (editMode && editCategoryId) {
        // ✅ EDIT category
        await updateCategory(editCategoryId, formData);
        toast.success("Category updated successfully!");
      } else {
        // ✅ ADD category
        await createCategory(formData);
        toast.success("Category created successfully!");
      }

      // reset & refresh
      handleCloseModal();
      fetchCategories();
    } catch (err) {
      hadleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  // Trigger Edit
  const handleEdit = (cat) => {
    setEditMode(true);
    setEditCategoryId(cat._id);
    setNewCategory(cat.name);
    setPreview(cat.categoryImage || null);
    setShowModal(true);
  };

  // Stub Delete (API not ready)
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;
    try {
      await deleteCategory(id);
      toast.success("Category deleted successfully!");
      setCategories(categories.filter((c) => c._id !== id));
    } catch (err) {
      hadleApiError(err);
    }
  };

  // Reset form state
  const handleCloseModal = () => {
    setShowModal(false);
    setEditMode(false);
    setEditCategoryId(null);
    setNewCategory("");
    setCategoryImage(null);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="w-full h-full p-6 overflow-y-auto scrollbar-hide bg-gray-50">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
            Categories
          </h2>
          <button
            onClick={() => setShowModal(true)}
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg shadow"
          >
            ➕ Category
          </button>
        </div>

        {/* Categories Table / Cards */}
        <div className="bg-white rounded-lg overflow-hidden mb-10">
          {categories.length === 0 ? (
            <div className="text-center flex justify-center items-center h-full py-10 text-gray-500 italic">
              <Loader />
            </div>
          ) : (
            <>
              {/* Desktop Table */}
              <table className="hidden md:table w-full text-sm text-gray-700">
                <thead className="bg-gray-100 text-gray-600 uppercase text-xs tracking-wide">
                  <tr>
                    <th className="py-3 px-4 text-left font-medium">Image</th>
                    <th className="py-3 px-4 text-left font-medium">Name</th>
                    <th className="py-3 px-4 text-center font-medium">
                      Subcategories
                    </th>
                    <th className="py-3 px-4 text-center font-medium">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {categories.map((c) => (
                    <tr
                      key={c._id}
                      className="hover:bg-gray-50 transition"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center">
                          <img
                            src={c.categoryImage || "/no-image.png"}
                            alt={c.name}
                            className="h-12 w-12 rounded-lg object-cover border border-gray-200"
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3 font-semibold text-gray-800">
                        {c.name}
                      </td>
                      <td className="px-4 py-3 text-center">
                        <span className="inline-block px-3 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full">
                          {c.subCategories?.length || 0}
                        </span>
                      </td>
                      <td className="px-4 py-3 flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(c)}
                          className="px-3 py-2 bg-blue-500 text-white rounded text-xs cursor-pointer hover:bg-blue-600 transition"
                        >
                          Edit
                        </button>
                        {/* Delete commented until API is ready */}
                        
                        <button
                          onClick={() => handleDelete(c._id)}
                          className="px-3 py-2 bg-red-500 text-white rounded text-xs cursor-pointer hover:bg-red-600 transition"
                        >
                          Delete
                        </button>
                       
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Mobile Card View */}
              <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 p-4 md:hidden">
                {categories.map((c) => (
                  <div
                    key={c._id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col gap-3 hover:shadow-md hover:scale-[1.01] transition"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={c.categoryImage || "/no-image.png"}
                        alt={c.name}
                        className="h-14 w-14 rounded-lg object-cover border border-gray-200 shadow-sm"
                      />
                      <div>
                        <p className="font-semibold text-gray-800">{c.name}</p>
                        <p className="text-gray-500 text-sm">
                          {c.subCategories?.length || 0} Subcategories
                        </p>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                      <button
                        onClick={() => handleEdit(c)}
                        className="flex-1 px-4 py-2 bg-blue-500 text-white font-medium text-sm rounded-md hover:bg-blue-600 transition"
                      >
                        Edit
                      </button>
                      {/* Delete commented */}
                      
                      <button
                        onClick={() => handleDelete(c._id)}
                        className="flex-1 px-4 py-2 bg-red-500 text-white font-medium text-sm rounded-md hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                     
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal for Add/Edit */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 px-2">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold ">
                {editMode ? "Edit Category" : "Add Category"}
              </h3>
              <FaTimes
                className="text-xl cursor-pointer"
                onClick={handleCloseModal}
              />
            </div>
            <form onSubmit={handleSaveCategory} className="space-y-5">
              <div>
                <label className="block text-sm font-medium mb-1">
                  Category Name
                </label>
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Enter Category Name"
                />
              </div>

              {/* Icon Upload */}
              <div className="flex flex-col items-center">
                <label className="block text-sm font-medium mb-2">
                  Category Icon
                </label>
                <label
                  htmlFor="categoryImageUpload"
                  className="flex items-center justify-center w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-orange-400 transition"
                >
                  {preview ? (
                    <img
                      src={preview}
                      alt="preview"
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <span className="text-3xl text-gray-400">+</span>
                  )}
                </label>
                <input
                  id="categoryImageUpload"
                  type="file"
                  accept="image/*"
                  ref={fileRef}
                  onChange={handleImageChange}
                  className="hidden"
                />
                {preview && (
                  <button
                    type="button"
                    onClick={clearImage}
                    className="mt-2 text-red-500 text-sm hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full ${
                  editMode
                    ? "bg-blue-500 hover:bg-blue-600"
                    : "bg-orange-500 hover:bg-orange-600"
                } text-white py-2.5 rounded-md font-medium transition disabled:opacity-50`}
              >
                {loading
                  ? editMode
                    ? "Updating..."
                    : "Saving..."
                  : editMode
                  ? "Update"
                  : "Submit"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { hadleApiError } from "../../utils/ErrorHandler";
import { AllCategories } from "../../api/receptionEndPoints";
import { createSubCategory, deleteSubCategory, updateSubCategory } from "../../api/adminEndPoints"; // ✅ added update API
import { FaTimes } from "react-icons/fa";
import Select from "react-select";
import Loader from "../../components/dashbord/Loader";

export default function AddSubCategory() {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [subCategoryName, setSubCategoryName] = useState("");
  const [loading, setLoading] = useState(false);

  // Edit state
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState(null); // { name, parentId, parentName }

  // Fetch Categories + Flatten SubCategories
  const fetchCategories = async () => {
    try {
      const res = await AllCategories();
      const cats = res?.data?.data || [];
      setCategories(cats);

      const subs = [];
      cats.forEach((cat) =>
        cat.subCategories.forEach((sc) =>
          subs.push({
            id: `${cat._id}-${sc}`,
            name: sc,
            parentId: cat._id,
            parentName: cat.name,
          })
        )
      );
      setSubCategories(subs);
    } catch (err) {
      hadleApiError(err);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Save handler (Add or Edit)
  const handleSave = async (e) => {
    e.preventDefault();
    if (!selectedCategory) return toast.error("Select a parent category");
    if (!subCategoryName.trim()) return toast.error("Subcategory name required");

    setLoading(true);
    try {
      if (editMode && editData) {
        // ✅ UPDATE existing subcategory
        await updateSubCategory(selectedCategory, {
          oldName: editData.name,
          newName: subCategoryName.trim(),
        });
        toast.success("Subcategory updated successfully!");
      } else {
        // ✅ CREATE new subcategory
        await createSubCategory({
          category: selectedCategory,
          subCategory: subCategoryName.trim(),
        });
        toast.success("Subcategory created successfully!");
      }

      handleClose();
      fetchCategories();
    } catch (err) {
      hadleApiError(err);
    } finally {
      setLoading(false);
    }
  };

  // Trigger Edit
  const handleEdit = (sub) => {
    setEditMode(true);
    setEditData(sub);
    setSelectedCategory(sub.parentId);
    setSubCategoryName(sub.name);
    setShowModal(true);
  };

  // Reset / Close Modal
  const handleClose = () => {
    setShowModal(false);
    setEditMode(false);
    setEditData(null);
    setSelectedCategory("");
    setSubCategoryName("");
  };

  const handleDelete = async (sub) => {
      if (!window.confirm("Are you sure you want to delete this subCategory?")) return;
      try {
        await deleteSubCategory(sub.parentId,sub.name);
        toast.success("subCategory deleted successfully!");
        fetchCategories()
      } catch (err) {
        hadleApiError(err);
      }
    };

  return (
    <div className="w-full h-full p-6 overflow-y-auto bg-gray-50 scrollbar-hide">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-gray-800">
            Subcategories
          </h2>
          <button
            onClick={() => {
              handleClose(); // Reset before open
              setShowModal(true);
            }}
            className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg shadow"
          >
            ➕ Subcategory
          </button>
        </div>

        {/* Subcategories Table */}
        <div className="bg-white rounded-lg overflow-hidden mb-10">
          {subCategories.length === 0 ? (
            <div className="text-center flex justify-center py-10 text-gray-500 italic">
              <Loader />
            </div>
          ) : (
            <table className="hidden md:table w-full text-sm text-gray-700">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs tracking-wide">
                <tr>
                  <th className="py-3 px-4 text-left font-medium">
                    Subcategory
                  </th>
                  <th className="py-3 px-4 text-left font-medium">
                    Parent Category
                  </th>
                  <th className="py-3 px-4 text-center font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {subCategories.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 font-semibold">{s.name}</td>
                    <td className="px-4 py-3 text-gray-700">{s.parentName}</td>
                    <td className="px-4 py-3 flex justify-center gap-2">
                      <button
                        onClick={() => handleEdit(s)}
                        className="px-3 py-2 bg-blue-500 text-white rounded text-xs hover:bg-blue-600 transition"
                      >
                        Edit
                      </button>
                      <button onClick={()=>handleDelete(s)} className="px-3 py-2 bg-red-500 text-white rounded text-xs hover:bg-red-600 transition">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Mobile Card List */}
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 p-4 md:hidden">
            {subCategories.map((s) => (
              <div
                key={s.id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col gap-3 hover:shadow-md hover:scale-[1.01] transition"
              >
                <div>
                  <p className="font-semibold leading-tight">{s.name}</p>
                  <p className="text-gray-500 text-sm">Parent: {s.parentName}</p>
                </div>
                <div className="flex justify-end gap-2 pt-2 border-t border-gray-100">
                  <button
                    onClick={() => handleEdit(s)}
                    className="flex-1 px-4 py-2 bg-blue-500 text-white font-medium text-sm rounded-md hover:bg-blue-600 transition"
                  >
                    Edit
                  </button>
                  <button onClick={()=>handleDelete(s)} className="flex-1 px-4 py-2 bg-red-500 text-white font-medium text-sm rounded-md hover:bg-red-600 transition">
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal for Add/Edit */}
      {showModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 px-2">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">
                {editMode ? "Edit Subcategory" : "Add Subcategory"}
              </h3>
              <FaTimes
                className="text-xl cursor-pointer"
                onClick={handleClose}
              />
            </div>
            <form onSubmit={handleSave} className="space-y-5">
              {/* Parent Category Selector */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Parent Category
                </label>
                <Select
                  className="text-sm"
                  placeholder="Select Category..."
                  options={categories.map((c) => ({
                    value: c._id,
                    label: c.name,
                  }))}
                  value={
                    selectedCategory
                      ? {
                          value: selectedCategory,
                          label:
                            categories.find((c) => c._id === selectedCategory)
                              ?.name || "",
                        }
                      : null
                  }
                  onChange={(option) => setSelectedCategory(option?.value || "")}
                />
              </div>

              {/* Subcategory Name */}
              <div>
                <label className="block text-sm font-medium mb-1">
                  Subcategory Name
                </label>
                <input
                  type="text"
                  value={subCategoryName}
                  onChange={(e) => setSubCategoryName(e.target.value)}
                  className="w-full border border-gray-300 rounded-md p-2 outline-none focus:ring-2 focus:ring-orange-400"
                  placeholder="Enter Subcategory Name"
                />
              </div>

              {/* Button */}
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
                  : "Save"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { AllProducts } from "../../api/receptionEndPoints";
import { setProducts } from "../../redux/ProductSlice";
import { addStock } from "../../api/adminEndPoints";
import { hadleApiError } from "../../utils/ErrorHandler";

function StockTable({getAllProducts}) {
  const { products } = useSelector((state) => state.product);
  const dispatch = useDispatch();
  const [stockInput, setStockInput] = useState({});

 

  useEffect(() => {
    getAllProducts();
  }, []);

  const handleStockChange = (id, value) => {
    setStockInput((prev) => ({ ...prev, [id]: value }));
  };

  const handleAddStock = async (id) => {
    const qty = Number(stockInput[id] || 0);
    if (qty <= 0) return toast.error("Enter valid stock qty");

    try {
      const res = await addStock(id, { quantity: qty });
      toast.success("Stock updated");

      // update redux products
      dispatch(
        setProducts(products.map((p) => (p._id === id ? res.data.data : p)))
      );

      setStockInput((prev) => ({ ...prev, [id]: "" }));
    } catch (err) {
      hadleApiError(err);
    }
  };
console.log(products)
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm">
      {products.length === 0 ? (
        <div className="text-center py-10 text-gray-500 italic">
          No products found.
        </div>
      ) : (
        <>
          {/* ✅ Desktop Table (matches AddCategory/SubCategory design) */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-gray-100 text-gray-600 uppercase text-xs tracking-wide">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">Product</th>
                  <th className="px-4 py-3 text-left font-medium">Category</th>
                  <th className="px-4 py-3 text-left font-medium">Price</th>
                  <th className="px-4 py-3 text-left font-medium">Stock</th>
                  <th className="px-4 py-3 text-center font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {products.map((p) => (
                  <tr key={p._id} className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 font-semibold text-gray-800">
                      {p.name}
                    </td>
                    <td className="px-4 py-3">{p.category?.name || "N/A"}</td>
                    <td className="px-4 py-3">Rs {p.price}</td>
                    <td className="px-4 py-3">{p.stock}</td>
                    <td className="px-4 py-3 flex items-center justify-center gap-2">
                      <input
                        type="number"
                        value={stockInput[p._id] || ""}
                        onChange={(e) =>
                          handleStockChange(p._id, e.target.value)
                        }
                        className="w-20 px-2 py-1 border border-gray-200 rounded-md focus:ring-2 focus:ring-orange-400 outline-none"
                        placeholder="Qty"
                      />
                      <button
                        onClick={() => handleAddStock(p._id)}
                        className="px-3 py-1 bg-orange-500 text-white rounded-md text-xs cursor-pointer hover:bg-orange-600 transition"
                      >
                        Add
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ✅ Mobile Card View (fixed button width issue) */}
          <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 p-4 md:hidden">
            {products.map((p) => (
              <div
                key={p._id}
                className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col gap-3"
              >
                {/* Info */}
                <div>
                  <p className="font-semibold text-gray-800">{p.name}</p>
                  <p className="text-gray-500 text-sm">
                    Category: {p.category?.name || "N/A"}
                  </p>
                  <p className="text-gray-500 text-sm">Price: ${p.price}</p>
                  <p className="text-gray-500 text-sm">Stock: {p.stock}</p>
                </div>

                {/* Action Inputs */}
                <div className="flex gap-2 w-full mt-2">
                  <input
                    type="number"
                    value={stockInput[p._id] || ""}
                    onChange={(e) => handleStockChange(p._id, e.target.value)}
                    className="flex-1 w-10/12 px-3 py-2 border border-gray-200 rounded-md focus:ring-2 focus:ring-orange-400 outline-none"
                    placeholder="Qty"
                  />
                  <button
                    onClick={() => handleAddStock(p._id)}
                    className="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 transition text-sm w-28"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default StockTable;
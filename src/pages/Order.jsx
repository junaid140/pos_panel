import React, { useEffect, useState, useRef } from "react";
import Navbar from "../components/dashbord/Navbar";
import { deleteOrder, showOrders, updateOrder } from "../api/orderEndPoints";
import { hadleApiError } from "../utils/ErrorHandler";
import Loader from "../components/dashbord/Loader";
import { toast } from "react-toastify";

function Order() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editId, setEditId] = useState(null);
  const [returnAmount, setReturnAmount] = useState();
  const inputRef = useRef(null);

  // focus input whenever editId changes
  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, [editId]);

  const AllOrders = async () => {
    try {
      const res = await showOrders();
      setOrders(res.data.data.reverse());
    } catch (error) {
      hadleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    AllOrders();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  const handleOrderEditing = (order) => {
    if (editId === order._id) {
      setEditId(null);
    } else {
      setEditId(order._id);
      setReturnAmount(order.amountRemaining);
    }
  };

  const orderupdate = async (id) => {
    try {
      await updateOrder(id, returnAmount);
      toast.success("Order updated Successfully");
      AllOrders();
      setEditId(null);
    } catch (error) {
      hadleApiError(error);
    }
  };

  const handleDeleteOrder = async (id) => {
    try {
      setLoading(true);
      await deleteOrder(id);
      toast.success("Order Deleted Successfully");
      AllOrders();
    } catch (error) {
      hadleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Content */}
      <div className="flex-1 p-4 md:p-8 pt-20">
        <h2 className="text-xl font-bold mb-4">📦 All Orders</h2>

        {/* Cards for mobile */}
        <div className="lg:hidden max-h-[70vh] overflow-y-auto pr-2">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {orders.length === 0 ? (
              <div className="flex flex-col items-center justify-center text-gray-500 py-12">
                <p className="italic text-lg">No orders found</p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order._id}
                  className="bg-white rounded-lg shadow-md border border-gray-100 p-5 transition-all hover:shadow-lg hover:-translate-y-1"
                >
                  {/* Header */}
                  <div className="flex justify-between items-center mb-3">
                    <div>
                      <p className="font-bold capitalize text-gray-900">
                        {order.customer?.name || "Unknown"}
                      </p>
                      <p className="text-sm text-gray-500">
                                              <span className="font-semibold">Cell:</span>{" "}
                        {order.customer?.phone || "-"}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 text-xs rounded-full font-medium ${
                        order.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>

                  <hr className="my-2" />

                  {/* Body Content */}
                  <div className="space-y-2 text-sm text-gray-700">
                   <p>
                      <span className="font-semibold">OrderId:</span>{" "}
                      #{order._id.slice(-5)}
                    </p>
                    <p>
                      <span className="font-semibold">Date:</span>{" "}
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                    
                    <p>
                      <span className="font-semibold">Qty:</span>{" "}
                      {order.totalQuantity}
                    </p>
                    <p>
                      <span className="font-semibold">SubTotal:</span> Rs{" "}
                      {order.subTotal}
                    </p>
                    <p>
                      <span className="font-semibold">Paid:</span> Rs{" "}
                      {order.amountPaid}
                    </p>
                    <p>
                      <span className="font-semibold">Remaining:</span>{" "}
                      {editId === order._id ? (
                        <input
                          ref={inputRef}
                          type="number"
                          value={returnAmount}
                          onChange={(e) => setReturnAmount(e.target.value)}
                          className="w-24 px-2 py-1 border rounded-md text-center focus:ring-2 focus:ring-blue-400"
                        />
                      ) : (
                        <span
                          className={`font-bold ${
                            order.amountRemaining > 0
                              ? "text-red-600"
                              : "text-green-600"
                          }`}
                        >
                          Rs {order.amountRemaining}
                        </span>
                      )}
                    </p>
                    <p>
                      <span className="font-semibold">Method:</span>{" "}
                      {order.paymentMethod}
                    </p>
                  </div>

                  <hr className="my-3" />

                  {/* Actions */}
                  <div className="flex gap-3">
                    {editId === order._id ? (
                      <button
                        onClick={() => orderupdate(order._id)}
                        className="flex-1 px-4 py-2 bg-green-500 text-white font-medium text-sm rounded-md hover:bg-green-600 transition"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        onClick={() => handleOrderEditing(order)}
                        className="flex-1 px-4 py-2 bg-blue-500 text-white font-medium text-sm rounded-md hover:bg-blue-600 transition"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteOrder(order._id)}
                      className="flex-1 px-4 py-2 bg-red-500 text-white font-medium text-sm rounded-md hover:bg-red-600 transition"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Table for desktop */}
        <div className="hidden lg:block overflow-x-auto bg-white shadow rounded-lg">
          <div className="max-h-[60vh] scrollbar-hide overflow-y-auto rounded-lg ">
            <table className="w-full border border-gray-300 text-sm">
              <thead className="bg-gray-200 text-gray-700 uppercase text-xs ">
                <tr>
                  <th className="px-4 py-3 border border-gray-300">Ord ID</th>
                  <th className="px-4 py-3 border border-gray-300">Customer</th>
                  <th className="px-4 py-3 border border-gray-300">Phone</th>
                  <th className="px-4 py-3 border border-gray-300">Date</th>
                  <th className="px-4 py-3 border border-gray-300">Qty</th>
                  <th className="px-4 py-3 border border-gray-300">SubTotal</th>
                  <th className="px-4 py-3 border border-gray-300">Paid</th>
                  <th className="px-4 py-3 border border-gray-300">Remaining</th>
                  <th className="px-4 py-3 border border-gray-300">Method</th>
                  <th className="px-4 py-3 border border-gray-300">Status</th>
                  <th className="px-4 py-3 border border-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td
                      colSpan={11}
                      className="text-center py-6 text-gray-500 border"
                    >
                      No orders found
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr
                      key={order._id}
                      className="border-b hover:bg-gray-50 even:bg-gray-50/50 text-center"
                    >
                      <td className="px-4 py-3 border border-gray-300">
                        #{order._id.slice(-5)}
                      </td>
                      <td className="px-4 py-3 border border-gray-300">
                        {order.customer?.name || "-"}
                      </td>
                      <td className="px-4 py-3 border border-gray-300 ">
                        {order.customer?.phone || "-"}
                      </td>
                      <td className="px-4 py-3 border border-gray-300">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-3 border border-gray-300">
                        {order.totalQuantity}
                      </td>
                      <td className="px-4 py-3 border border-gray-300">
                        Rs {order.subTotal}
                      </td>
                      <td className="px-4 py-3 border border-gray-300">
                        Rs {order.amountPaid}
                      </td>
                      <td className="px-4 py-3 border border-gray-300 text-center w-32">
                        {editId === order._id ? (
                          <input
                            ref={inputRef}
                            type="number"
                            value={returnAmount}
                            onChange={(e) => setReturnAmount(e.target.value)}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-center"
                          />
                        ) : (
                          <>Rs {order.amountRemaining}</>
                        )}
                      </td>
                      <td className="px-4 py-3 border border-gray-300 capitalize">
                        {order.paymentMethod}
                      </td>
                      <td
                        className={`px-4 py-3 border border-gray-300 font-medium ${
                          order.status === "completed"
                            ? "text-green-600"
                            : "text-orange-600"
                        }`}
                      >
                        {order.status}
                      </td>
                      <td className="px-4 py-3 border border-gray-300">
                        <div className="flex flex-col sm:flex-row gap-2 justify-center">
                          {editId === order._id ? (
                            <button
                              onClick={() => orderupdate(order._id)}
                              className="px-3 py-2 bg-green-500 text-white rounded text-xs hover:bg-green-600"
                            >
                              Save
                            </button>
                          ) : (
                            <button
                              onClick={() => handleOrderEditing(order)}
                              className="px-3 py-2 bg-blue-500 text-white rounded text-xs hover:bg-blue-600"
                            >
                              Edit
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteOrder(order._id)}
                            className="px-3 py-2 bg-red-500 text-white rounded text-xs hover:bg-red-600"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Order;

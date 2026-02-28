import React, { useEffect, useState } from "react";
import Navbar from "../components/dashbord/Navbar";
import {
  addCustomers,
  deleteCustomer,
  getCustomers,
  updateCustomer,
} from "../api/customerEndpoints";
import { hadleApiError } from "../utils/ErrorHandler";
import { toast } from "react-toastify";
import Loader from "../components/dashbord/Loader";
import { useNavigate } from "react-router-dom";
export const customerLedger = async (req, res) => {
  try {
    const { id } = req.params;

    const customer = await Customer.findById(id);
    if (!customer) return errorResponse(res, "Customer not found", 404);

    const orders = await Order.find({ customer: id });

    const totalOrders = orders.length;
    const { totalAmount } = computeOrderTotals(orders);

    // Derive totals; do not reset totalReceived/totalReturnable here
    const totalReceived = n(customer.totalReceived);
    const totalReturnable = n(customer.totalReturnable);

    customer.totalAmount = totalAmount;
    customer.totalRemaining = Math.max(0, totalAmount - totalReceived - totalReturnable);
    customer.balance = totalReceived - totalAmount;

    await customer.save();

    return successResponse(res, "Ledger of customer", {
      customer: {
        id: customer._id,
        name: customer.name,
        phone: customer.phone,
        totalOrders,
        totalAmount: customer.totalAmount,
        totalReceived: customer.totalReceived || 0,
        totalRemaining: customer.totalRemaining || 0,
        totalReturnable: customer.totalReturnable || 0,
        balance: customer.balance || 0,
      },
    });
  } catch (error) {
    return errorResponse(res, "Failed to get customer ledger", 500, error.message);
  }
};
function Customers() {
  const [customers, setCustomers] = useState([]);
  const [customer, setCustomer] = useState(null);


  const [addCustomer, setAddCustomer] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate()
  const getAllCustomers = async () => {
    try {
      const res = await getCustomers();
      setCustomers(res.data.data);
    } catch (error) {
      hadleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAllCustomers();
  }, [customer]);

 


 

  const addNewCustomer = async () => {
    setLoading(true);
    try {
      await addCustomers({ name, phone, address });
      toast.success("Customer Added Successfully");
      getAllCustomers();
    } catch (error) {
      hadleApiError(error);
    } finally {
      setLoading(false);
      handleCancel();
    }
  };

  const deleteCustomerHandler = async (id) => {
    if (!window.confirm("Are you sure you want to delete this customer?"))
      return;
    setLoading(true);
    try {
      await deleteCustomer(id);
      toast.success("Customer Deleted Successfully");
      getAllCustomers();
    } catch (error) {
      hadleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (customer) => {
    setAddCustomer(true);
    setName(customer.name);
    setPhone(customer.phone);
    setAddress(customer.address);
    setEditingCustomer(customer);
  };

  const customerUpdate = async () => {
    if (!editingCustomer) return;

    try {
      setLoading(true);
      await updateCustomer(editingCustomer._id, name, phone, address);
      toast.success("Customer Updated Successfully");
      getAllCustomers();
      handleCancel();
    } catch (error) {
      hadleApiError(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setAddCustomer(false);
    setName("");
    setPhone("");
    setAddress("");
    setEditingCustomer(null);
  };

  // Filter by search
  const filteredCustomers = customers.filter((c) =>
    c.name.toLowerCase().startsWith(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }

  const highlightText = (text, query) => {
  if (!query) return text;
  const index = text.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return text;

  const before = text.substring(0, index);
  const match = text.substring(index, index + query.length);
  const after = text.substring(index + query.length);

  return (
    <>
      {before}
      <span className="text-orange-500 font-semibold">{match}</span>
      {after}
    </>
  );
};

const handleCustomer = (customer)=>{
  navigate(`/customerDetails/${customer._id}`)
}

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="p-4 md:p-8 flex-1">
        {/* Heading + Search + Add Btn */}
        <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center mb-4">
          <h2 className="text-xl md:text-2xl font-bold mb-2 sm:mb-0">
            All Customers
          </h2>
          <div className="flex gap-2 items-center w-11/12 sm:w-auto">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by Customer..."
              className="px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-orange-400 text-sm w-full sm:w-64"
            />
            <button
              onClick={() => setAddCustomer(true)}
              className="bg-orange-500 text-center py-2 w-56 sm:w-44 rounded-lg cursor-pointer text-white font-medium text-sm md:text-lg"
            >
              + Customer
            </button>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block max-h-[60vh] overflow-y-auto scrollbar-hide w-full max-w-7xl mx-auto overflow-x-auto shadow rounded-lg">
          <table className="w-full text-sm border border-gray-300">
            <thead className="bg-gray-200 text-gray-700">
              <tr>
                <th className="px-4 py-3 border">CID</th>
                <th className="px-4 py-3 border">Name</th>
                <th className="px-4 py-3 border">Phone</th>
                <th className="px-4 py-3 border">Address</th>
                <th className="px-4 py-3 border text-center">Orders</th>
                <th className="px-4 py-3 border text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer, i) => (
                <tr 
                  key={customer._id}
                  className={`${
                    i % 2 === 0 ? "bg-white" : "bg-gray-50"
                  } hover:bg-gray-100`}
                >
                  <td className="px-4 py-3 border">{customer._id.slice(-5)}</td>
                  <td className={`px-4 py-3 border`}>{highlightText(customer.name, searchQuery)}</td>
                  <td className="px-4 py-3 border">{customer.phone}</td>
                  <td className="px-4 py-3 border max-w-[150px]">
                    {customer.address}
                  </td>
                  <td className="px-4 py-3 border text-center">
                    <button
                      onClick={() => handleCustomer(customer)}
                      className="px-4 cursor-pointer py-2 bg-orange-500 text-white rounded text-xs hover:bg-orange-600"
                    >
                      View Orders
                    </button>
                  </td>
                  <td className="px-4 py-3 border text-center">
                    <div className="flex flex-col sm:flex-row justify-center gap-2">
                      <button
                        onClick={() => handleEdit(customer)}
                        className="px-4 cursor-pointer py-2 bg-blue-500 text-white rounded hover:bg-blue-600 text-xs"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteCustomerHandler(customer._id)}
                        className="px-4 py-2 cursor-pointer bg-red-500 text-white rounded hover:bg-red-600 text-xs"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => handleCustomer(customer)}
                        className="px-4 py-2 cursor-pointer bg-gray-700 text-white rounded hover:bg-gray-800 text-xs"
                      >
                        Ledger
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:hidden">
          {filteredCustomers.map((c) => (
            <div
              key={c._id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-4 flex flex-col justify-between"
            >
              <div>
                <p className="font-bold text-lg">{highlightText(c.name, searchQuery)}</p>
                <p className="text-xs text-gray-500">CID: {c._id.slice(-5)}</p>
                <p className="text-sm"><span className="font-semibold">Phone:</span> {c.phone}</p>
                <p className="text-sm"><span className="font-semibold">Address:</span> {c.address}</p>
              </div>
              <div className="mt-4 pt-2 border-t flex flex-col gap-2">
                <button onClick={() => handleCustomer(c)} className="px-4 py-2 cursor-pointer bg-orange-500 text-white rounded hover:bg-orange-600 text-sm">View Orders</button>
                <div className="grid grid-cols-3 gap-2">
                  <button onClick={() => handleEdit(c)} className="py-2 bg-blue-500 cursor-pointer text-white rounded hover:bg-blue-600 text-xs">Edit</button>
                  <button onClick={() => deleteCustomerHandler(c._id)} className="py-2 cursor-pointer bg-red-500 text-white rounded hover:bg-red-600 text-xs">Delete</button>
                  <button onClick={() => handleCustomer(c)} className="py-2 bg-gray-700 cursor-pointer text-white rounded hover:bg-gray-800 text-xs">Ledger</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for Add / Edit */}
        {addCustomer && (
          <div className="fixed inset-0 flex items-center justify-center p-4 z-50 backdrop-blur bg-black/30">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md max-h-[90vh] overflow-y-auto p-6">
              <div className="flex justify-between items-center border-b pb-2 mb-4">
                <h2 className="font-semibold text-lg">
                  {editingCustomer ? "Edit Customer" : "Add New Customer"}
                </h2>
                <button onClick={handleCancel} className="p-1 text-gray-600 hover:bg-gray-100 rounded-full">✕</button>
              </div>
              <form className="flex flex-col gap-y-3">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name" className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500"/>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone" type="number" className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500"/>
                <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Address" className="p-3 border rounded-lg outline-none focus:ring-2 focus:ring-orange-500"/>
                <button type="button" onClick={editingCustomer ? customerUpdate : addNewCustomer} className={`${editingCustomer ? "bg-blue-500 hover:bg-blue-600" : "bg-orange-500 hover:bg-orange-600"} text-white p-3 rounded-lg self-end`}>
                  {editingCustomer ? "Update" : "+Add"}
                </button>
              </form>
            </div>
          </div>
        )}

       
        
      </div>
    </div>
  );
}

export default Customers;










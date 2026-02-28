import React, { useEffect, useState } from "react";
import Navbar from "../components/dashbord/Navbar";
import { hadleApiError } from "../utils/ErrorHandler";
import Loader from "../components/dashbord/Loader";
import { getSystemLadger, systemLedgerFilter } from "../api/receptionEndPoints";
import Select from "react-select";
import { useNavigate } from "react-router-dom";

function SystemLedger() {
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("overall");
  const [ledger, setLedger] = useState(null);
const [error, setError] = useState(null);

const navigate = useNavigate()
const options = [
  { value: "today", label: "Today" },
  { value: "last7days", label: "Last 7 Days" },
  { value: "lastMonth", label: "Last Month" },
  { value: "lastYear", label: "Last Year" },
  { value: "overall", label: "Overall" },
];
useEffect(() => {
  fetchLedger(filter);
}, [filter]);

const fetchLedger = async (filter) => {
  setLoading(true);
  try {
    const res = filter
      ? await systemLedgerFilter(filter)
      : await getSystemLadger();

    if (res?.data?.data) {
      setLedger(res.data.data);
      setError(null);
    } else {
      setError("No ledger data found");
    }
  } catch (err) {
    hadleApiError(err);
    setError("Failed to load ledger");
  } finally {
    setLoading(false);
  }
};





// Before rendering, check for error or missing data
if (error) {
  return (
    <div className="h-screen flex items-center justify-center text-red-600">
      {error}
    </div>
  );
}

if (!ledger || loading) {
  return (
    <div className="h-screen flex items-center justify-center">
      <Loader />
    </div>
  );
}

const summary = ledger?.summary || {};
console.log("summary",summary)
const customerLedgers = ledger?.customerLedgers || [];
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Navbar />

      <div className="p-4 sm:p-6 flex-1 overflow-y-auto scrollbar-hide">
        <div className="flex flex-col gap-y-4 sm:flex-row items-center justify-between mb-6">
          <h2 className="text-xl sm:text-2xl font-bold">📊 System Ledger</h2>

          {/* Filter Dropdown */}
<Select
  options={options}
  value={options.find((o) => o.value === filter)}
  onChange={(opt) => setFilter(opt.value)}
  className="w-48 text-sm"
  styles={{
    control: (base, state) => ({
      ...base,
      borderRadius: "0.5rem",
      borderColor: state.isFocused ? "#fb923c" : "#d1d5db",
      boxShadow: state.isFocused ? "0 0 0 2px rgba(251, 146, 60, 0.3)" : "none",
      "&:hover": { borderColor: "#fb923c" },
      minHeight: "36px",
    }),
    valueContainer: (base) => ({
      ...base,
      padding: "0 8px",
    }),
    indicatorsContainer: (base) => ({
      ...base,
      paddingRight: "6px",
    }),
    menu: (base) => ({
      ...base,
      borderRadius: "0.5rem",
      overflow: "hidden",
    }),
  }}
/>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {[
            { label: "Total Customers", value: summary.totalCustomers?? 0 },
            { label: "Total Orders", value: summary.totalOrders?? 0 },
            { label: "Total Amount", value: `Rs. ${Math.round(summary.totalAmount)?? 0}` },
            {
              label: "Received",
              value: `Rs. ${Math.round(summary.totalReceived)?? 0}`,
              color: "text-green-600",
            },
            {
              label: "Remaining",
              value: `Rs. ${Math.round(summary.totalRemaining)?? 0}`,
              color: "text-red-600",
            },
            {
              label: "Returnable",
              value: `Rs. ${Math.round(summary.totalReturnable)?? 0}`,
              color: "text-yellow-600",
            },
            {
              label: "Balance",
              value: `Rs. ${Math.round(summary.totalBalance)?? 0}`,
              color:
                summary.totalBalance >= 0 ? "text-green-600" : "text-red-600",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-4 bg-white shadow rounded-lg flex flex-col justify-between"
            >
              <h4 className="text-sm text-gray-500">{item.label}</h4>
              <p className={`text-lg sm:text-xl font-bold ${item.color || ""}`}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Customer Ledger Section */}
        <div className="space-y-4">
          {/* Mobile View -> Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:hidden">
            {customerLedgers.map((c) => (
              <div
                key={c.id}
                className="bg-white shadow-lg rounded-xl p-5 border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="flex justify-between items-center mb-3">
                  <div>
                    <h3 className="font-semibold text-lg text-gray-800">
                      {c.name}
                    </h3>
                    <p className="text-sm capitalize text-gray-500">{c.phone}</p>
                  </div>
                  <div className="px-3 py-1 text-xs rounded-full bg-blue-100 text-blue-700 font-medium">
                    {c.totalOrders} Orders
                  </div>
                </div>

                <hr className="my-3 border-gray-200" />

                <div className="space-y-2 text-sm">
                  <p className="flex justify-between">
                    <span className="text-gray-600">Total</span>
                    <span className="font-medium">Rs. {Math.round(c.totalAmount)}</span>
                  </p>
                  <p className="flex justify-between text-green-600">
                    <span>Received</span>
                    <span className="font-semibold">Rs. {Math.round(c.received)}</span>
                  </p>
                  <p className="flex justify-between text-red-600">
                    <span>Remaining</span>
                    <span className="font-semibold">Rs. {Math.round(c.remaining)}</span>
                  </p>
                  <p className="flex justify-between text-yellow-600">
                    <span>Returnable</span>
                    <span className="font-semibold">Rs. {Math.round(c.returnable)}</span>
                  </p>
                  <p
                    className={`flex justify-between font-semibold ${
                      c.balance >= 0 ? "text-green-700" : "text-red-700"
                    }`}
                  >
                    <span>Balance</span>
                    <span>Rs. {Math.round(c.balance)}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop View -> Table */}
          <div className="hidden lg:block bg-white shadow rounded-lg overflow-x-auto">
            <table className="w-full text-sm border border-gray-300">
              <thead className="bg-gray-200 text-gray-700">
                <tr>
                  <th className="px-4 py-3 border border-gray-300 text-left">
                    Customer
                  </th>
                  <th className="px-4 py-3 border border-gray-300 text-left">
                    Phone
                  </th>
                  <th className="px-4 py-3 border border-gray-300 text-center">
                    Orders
                  </th>
                  <th className="px-4 py-3 border border-gray-300 text-center">
                    Total
                  </th>
                  <th className="px-4 py-3 border border-gray-300 text-center">
                    Received
                  </th>
                  <th className="px-4 py-3 border border-gray-300 text-center">
                    Remaining
                  </th>
                  <th className="px-4 py-3 border border-gray-300 text-center">
                    Returnable
                  </th>
                  <th className="px-4 py-3 border border-gray-300 text-center">
                    Balance
                  </th>
                </tr>
              </thead>
              <tbody>
                {customerLedgers.map((c, i) => (
                  <tr 
                    key={c.id}
                    className={`${
                      i % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-gray-100 transition-colors`}
                  >
                    <td className="px-4 py-2 border border-gray-300">{c.name}</td>
                    <td className="px-4 py-2 border border-gray-300">
                      {c.phone}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 text-center">
                      {c.totalOrders}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 text-center">
                      Rs. {Math.round(c.totalAmount)}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 text-green-600 text-center">
                      Rs. {Math.round(c.received)}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 text-red-600 text-center">
                      Rs. {Math.round(c.remaining)}
                    </td>
                    <td className="px-4 py-2 border border-gray-300 text-yellow-600 text-center">
                      Rs. {Math.round(c.returnable)}
                    </td>
                    <td
                      className={`px-4 py-2 border border-gray-300 text-center ${
                        c.balance >= 0 ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      Rs. {Math.round(c.balance)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SystemLedger;

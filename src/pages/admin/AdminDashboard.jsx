import React, { useEffect, useState } from "react";

import Select from "react-select";
import Loader from "../../components/dashbord/Loader";
import {
  getSystemLadger,
  systemLedgerFilter,
} from "../../api/receptionEndPoints";
import Navbar from "../../components/dashbord/Navbar";

function AdminDashboard() {
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("overall");
  const [ledger, setLedger] = useState(null);
  const [error, setError] = useState(null);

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
  return (
    <div className="h-screen flex flex-col bg-gray-50">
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
                boxShadow: state.isFocused
                  ? "0 0 0 2px rgba(251, 146, 60, 0.3)"
                  : "none",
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
            { label: "Total Customers", value: summary.totalCustomers ?? 0 },
            { label: "Total Orders", value: summary.totalOrders ?? 0 },
            { label: "Total Amount", value: `Rs. ${summary.totalAmount ?? 0}` },
            {
              label: "Received",
              value: `Rs. ${summary.totalReceived ?? 0}`,
              color: "text-green-600",
            },
            {
              label: "Remaining",
              value: `Rs. ${summary.totalRemaining ?? 0}`,
              color: "text-red-600",
            },
            {
              label: "Returnable",
              value: `Rs. ${summary.totalReturnable ?? 0}`,
              color: "text-yellow-600",
            },
            {
              label: "Balance",
              value: `Rs. ${summary.totalBalance ?? 0}`,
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
      </div>
    </div>
  );
}

export default AdminDashboard;

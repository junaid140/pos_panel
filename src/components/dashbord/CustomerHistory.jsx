import React, { useEffect, useState } from "react";
import axios from "axios";
import { ArrowDownCircle, ArrowUpCircle } from "lucide-react";
import { CustomerPaymentHistory } from "../../api/customerEndpoints";

const CustomerHistory = ({ customerId }) => {
  const [history, setHistory] = useState([]);
  const [customer, setCustomer] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await CustomerPaymentHistory(customerId);
        setHistory(res.data.data.transactions || []);
        setCustomer(res.data.data.customer || {});
      } catch (error) {
        console.error("Error fetching payment history:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [customerId]);

  if (loading) return <p className="text-center mt-8">Loading...</p>;

  // Helper function to safely format dates
  const formatDateTime = (item) => {
    const dateValue = item.date || item.createdAt;
    if (!dateValue) return "No date";
    const parsedDate = new Date(dateValue);
    if (isNaN(parsedDate)) return "Invalid date";
    return `${parsedDate.toLocaleDateString()} ${parsedDate.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    })}`;
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      {/* CUSTOMER INFO CARD */}
      <div className="bg-white shadow-md rounded-2xl p-4 mb-6">
        <h2 className="text-lg font-semibold text-gray-800">{customer.name}</h2>
        <p className="text-gray-500 text-sm">{customer.phone}</p>
        <div className="flex justify-between items-center mt-3">
          <div className="text-sm text-green-600">
            You Got: Rs{" "}
            {history
              .filter((h) => h.type === "You Got")
              .reduce((sum, h) => sum + h.amount, 0)}
          </div>
          <div className="text-sm text-red-600">
            You Give: Rs{" "}
            {history
              .filter((h) => h.type === "You Give")
              .reduce((sum, h) => sum + h.amount, 0)}
          </div>
        </div>
      </div>

      {/* HISTORY LIST */}
      <div className="space-y-4">
        {history.length === 0 ? (
          <p className="text-center text-gray-500">No transactions yet</p>
        ) : (
          history
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .map((item, i) => (
              <div
                key={i}
                className={`flex ${
                  item.type === "You Got" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-md ${
                    item.type === "You Got"
                      ? "bg-green-100 text-green-900"
                      : "bg-red-100 text-red-900"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1 gap-x-2">
                    <div className="flex items-center gap-1 text-sm font-medium">
                      {item.type === "You Got" ? (
                        <ArrowDownCircle size={16} />
                      ) : (
                        <ArrowUpCircle size={16} />
                      )}
                      <span>{item.type}</span>
                    </div>
                    <span className="text-xs text-gray-600">
                      {formatDateTime(item)}
                    </span>
                  </div>
                  <div className="text-base font-semibold">
                    Rs {item.amount}
                    {item.returnAmount > 0 && (
                      <span className="text-xs text-gray-700 ml-1">
                        (Returned Rs {item.returnAmount})
                      </span>
                    )}
                  </div>
                  {item.note && (
                    <p className="text-sm text-gray-700 mt-1">{item.note}</p>
                  )}
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default CustomerHistory;

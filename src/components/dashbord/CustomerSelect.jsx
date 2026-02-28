import React, { useState, useEffect } from "react";
import { getCustomers } from "../../api/customerEndpoints";

function CustomerSelect({ customer, setCustomer,query, setQuery }) {
  const [open, setOpen] = useState(false);
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const res = await getCustomers();
        setCustomers(res?.data?.data || []);
      } catch (err) {
        console.error("Failed to fetch customers", err);
      }
    };
    fetchCustomers();
  }, []);

  const filtered = customers.filter((c) =>
    c.phone.toString().startsWith(query)
  );

  return (
    <div className="relative w-full">
      <input
        type="number"
        placeholder="Customer No"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setCustomer(null);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        className="border border-[#E4E4E4] outline-none w-full rounded-4xl py-1 px-3 text-[#464545] text-sm"
      />

     {open && (
  <ul className="absolute bg-white border thin-scrollbar border-gray-200 mt-1 w-full max-h-44 overflow-y-auto  z-50 rounded-lg shadow-lg">
    {query && (
      <li
        className="p-3 cursor-pointer text-blue-600 font-medium flex items-center gap-2 hover:bg-blue-50 rounded-md"
        onClick={() => {
          setCustomer({ phone: query, name: "" });
          setQuery(query);
          setOpen(false);
        }}
      >
        <span className="text-lg">➕</span>
        Create new "{query}"
      </li>
    )}
    {filtered.map((c) => (
      <li
        key={c._id}
        className="p-3 cursor-pointer flex items-start justify-between hover:bg-gray-50 rounded-md"
        onClick={() => {
          setCustomer(c);
          setQuery(c.phone);
          setOpen(false);
        }}
      >
        <div className="flex flex-col">
          <span className="font-medium text-gray-800">{c.phone}</span>
          <span className="text-sm text-gray-500">{c.name}</span>
        </div>
      </li>
    ))}
  </ul>
)}

    </div>
  );
}

export default CustomerSelect;

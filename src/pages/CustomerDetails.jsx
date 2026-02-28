import React, { useEffect, useState } from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import Navbar from "../components/dashbord/Navbar";
import { getCustomer, getCustomerLadger, getCustomerOrders, youGivePayment, youGotPayment } from "../api/customerEndpoints";
import { hadleApiError } from "../utils/ErrorHandler";
import { toast } from "react-toastify";
import { FaTimes } from "react-icons/fa";
import Loader from "../components/dashbord/Loader";
import CustomerHistory from "../components/dashbord/CustomerHistory";
import { useInvoiceActions } from "../utils/useInvoiceActions";
import PrintPopup from "../components/dashbord/PrintPopup";
import { useDispatch } from "react-redux";
import { clearCart } from "../redux/CartSlice";

function CustomerDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [customer, setCustomer] = useState(null);
  const [orders, setOrders] = useState([]);
  const [ledger, setLedger] = useState(null);

  const [loadingOrders, setLoadingOrders] = useState(true);
  const [loadingLedger, setLoadingLedger] = useState(true);
  const [error, setError] = useState("");
  const [youGot,setYouGot] = useState(false)
  const [youGive,setYouGive] = useState(false)
  const [gotAmount,setGotAmount] = useState(0)
  const [giveAmount,setGiveAmount] = useState(0)
  const [returnAmount,setReturnAmount] = useState(0)
  const [note,setNote] = useState('')
  const [showHistory,setShowHistory] = useState(false)
  const { handlePrint, handleDownloadPDF } = useInvoiceActions();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);


  const openInvoicePopup = (order) => {
    setSelectedOrder(order);
    setIsPopupOpen(true);
  };

  const closeInvoicePopup = () => {
    setIsPopupOpen(false);
    setSelectedOrder(null);

  };

  const Customer = async()=>{
    try {
      const res = await getCustomer(id)
      console.log("custoemr",res)
      setCustomer(res.data?.data)
      console.log(id)
    } catch (error) {
      hadleApiError(error)
    }
  }

  useEffect(()=>{
    Customer()
  },[id])

  // Map order to invoice data format
  // Map order to invoice data format — INCLUDE CUSTOMER INFO
const mapOrderToInvoiceData = (order) => ({
  customerName: order.customerName || customer?.name || "Walk-in Customer",
  customerNo: order.customerNo || customer?.phone || "N/A",
  method: order.paymentMethod || "cash",
  items: (order.items || []).map((item) => ({
    name: item.name,
    price: item.totalPrice,
    quantity: item.quantity,
  })),
  note: order.note || "",
  total: order.subTotal,
  discount: order.discount || 0,
});

  // Helpers
  const formatRs = (n) => `Rs ${Number(n || 0).toLocaleString()}`;
  const safe = (v, fallback = "—") => (v === 0 || v ? v : fallback);

  const statusBadge = (status) => {
    const map = {
      completed: "bg-green-100 text-green-700",
      paid: "bg-green-100 text-green-700",
      pending: "bg-yellow-100 text-yellow-700",
      processing: "bg-blue-100 text-blue-700",
      cancelled: "bg-red-100 text-red-700",
      default: "bg-gray-100 text-gray-700",
    };
    return map[status?.toLowerCase()] || map.default;
  };

  const fetchOrders = async () => {
    try {
      setLoadingOrders(true);
      const res = await getCustomerOrders(id);
      setOrders(Array.isArray(res?.data?.data) ? res.data.data : []);
    } catch (err) {
      setError(err?.message || "Failed to load orders");
      hadleApiError?.(err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const fetchLedger = async () => {
    try {
      setLoadingLedger(true);
      const res = await getCustomerLadger(id);
      setLedger(res?.data?.data || null);
    } catch (err) {
      setError(err?.message || "Failed to load ledger");
      hadleApiError?.(err);
    } finally {
      setLoadingLedger(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    fetchLedger();
    
  }, [id]);

  const {
    totalOrders = orders.length || 0,
    totalAmount = 0,
    received = 0,
    remaining = 0,
    returnable = 0,
    balance = 0,
  } = ledger || {};

  const isLoading = loadingOrders || loadingLedger;

  const handleYouGot = ()=>{
    setYouGot(true)
  }

  const handleYouGotPayment = async(e)=>{
    e.preventDefault()
    try {
      setLoadingLedger(true)
      const res = await youGotPayment(customer._id,gotAmount,note,returnAmount)
      toast.success(`You Recived Payment From ${customer?.name}`)
      console.log(res)
      fetchLedger()
      fetchOrders()
      Customer()
    } catch (error) {
      hadleApiError(error)
    }finally{
      setLoadingLedger(false)
      setYouGot(false)
    }

  }
  const handleYouGivePayment = async(e)=>{
    e.preventDefault()
    try {
      setLoadingLedger(true)
      const res = await youGivePayment(customer._id,giveAmount,note)
      toast.success(`You Recived Payment From ${customer?.name}`)
      console.log(res)
      fetchLedger()
      fetchOrders()
      Customer()
    } catch (error) {
      hadleApiError(error)
    }finally{
      setLoadingLedger(false)
    }


  }

  const customerHistory = ()=>{
    setShowHistory(true)

  }
  const setOrdersList =()=>{
    setShowHistory(false)
  }

  if(isLoading){
    <Loader/>
  }

  return (
    <div className="h-screen bg-gray-50 overflow-y-scroll scrollbar-hide ">
      <Navbar />
      <div className="container mx-auto px-4 py-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
              Customer details
            </h1>
            <p className="text-gray-500 text-sm">
              ID: <span className="font-mono">{id?.slice(-8)}</span>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button onClick={()=>handleYouGot()} className="inline-flex items-center px-3 py-2  cursor-pointer  bg-green-600 rounded-md text-white ">You Got</button>
            <button onClick={()=>setYouGive(true)} className="inline-flex items-center px-3 py-2 cursor-pointer bg-red-600 rounded-md text-white ">You Give</button>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center px-3 py-2 rounded-md border border-gray-200 bg-white text-gray-700 hover:bg-gray-50"
            >
              ← Back
            </button>
            <button
              onClick={() => {
                fetchOrders();
                fetchLedger();
              }}
              className="inline-flex items-center px-3 py-2 rounded-md bg-orange-500 text-white hover:bg-orange-600"
            >
              Refresh
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 p-3 text-red-700">
            {error}
          </div>
        )}

        {/* Customer info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          <div className="bg-white rounded-xl p-4 shadow-sm ring-1 ring-gray-100">
            <p className="text-xs uppercase text-gray-500">Name</p>
            <p className="mt-1 font-semibold capitalize">
              {customer?.name || "—"}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm ring-1 ring-gray-100">
            <p className="text-xs uppercase text-gray-500">Phone</p>
            <p className="mt-1 font-semibold">{customer?.phone || "—"}</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm ring-1 ring-gray-100">
            <p className="text-xs uppercase text-gray-500">Address</p>
            <p className="mt-1 font-semibold line-clamp-2">
              {customer?.address || "—"}
            </p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm ring-1 ring-gray-100">
            <p className="text-xs uppercase text-gray-500">Orders</p>
            <p className="mt-1 font-semibold">{safe(totalOrders, 0)}</p>
          </div>
        </div>

        {/* Ledger summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white rounded-xl p-4 shadow-sm ring-1 ring-gray-100 animate-pulse h-[84px]" />
            ))
          ) : (
            <>
              <StatCard label="Total Orders" value={safe(totalOrders, 0)} />
              <StatCard label="Amount" value={formatRs(Math.round(customer?.totalAmount))} />
              <StatCard label="Received" value={formatRs(Math.round(customer?.totalReceived))} positive />
              <StatCard label="Remaining" value={formatRs(Math.round(customer?.totalRemaining))} negative />
              <StatCard label="Returnable" value={formatRs(Math.round(customer?.totalReturnable))} warn />
              <StatCard
                label="Balance"
                value={formatRs(customer?.balance)}
                tone={customer?.balance >= 0 ? "positive" : "negative"}
              />
            </>
          )}
        </div>

        <div className="mx-auto w-full flex gap-x-2 my-2">
            <button onClick={()=>setOrdersList()} className="inline-flex items-center px-3 py-2 cursor-pointer bg-yellow-600 rounded-md text-white ">Orders</button>
            <button onClick={()=>customerHistory()} className="inline-flex items-center px-3 py-2 cursor-pointer bg-blue-600 rounded-md text-white ">History</button>

        </div>

{
  showHistory ? 
  <CustomerHistory customerId={id}/>
  :
<div className="bg-white rounded-xl shadow-sm ring-1 ring-gray-100 p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Orders</h2>
            <span className="text-sm text-gray-500">
              {loadingOrders ? "Loading…" : `${orders.length} total`}
            </span>
          </div>

          {loadingOrders ? (
            <OrderSkeleton />
          ) : orders.length === 0 ? (
            <div className="text-center text-gray-500 py-10">
              No orders found for this customer.
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order._id}
                  className="border rounded-lg p-4 bg-gray-50 border-gray-200"
                >
                  {/* Order header */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-3">
                    <p>
                      <span className="text-gray-500 text-sm">Order ID:</span>{" "}
                      <span className="font-medium">
                        #{order._id?.slice(-6)}
                      </span>
                    </p>
                    <p>
                      <span className="text-gray-500 text-sm">Date:</span>{" "}
                      <span className="font-medium">
                        {order.createdAt
                          ? new Date(order.createdAt).toLocaleString()
                          : "—"}
                      </span>
                    </p>
                    <p>
                      <span className="text-gray-500 text-sm">Payment:</span>{" "}
                      <span className="font-medium">
                        {order.paymentMethod || "—"}
                      </span>
                    </p>
                    <p>
                      <span className="text-gray-500 text-sm">Status:</span>{" "}
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${statusBadge(
                          order.status
                        )}`}
                      >
                        {order.status || "—"}
                      </span>
                    </p>
                  </div>
<div className="flex gap-2 mt-4 pt-3 border-t">
  <button
    onClick={() => openInvoicePopup(order)}
    className="px-3 py-1.5 bg-purple-600 text-white text-sm rounded hover:bg-purple-700"
  >
    🧾 View Invoice
  </button>
</div>
                  {/* Order totals */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm text-gray-700">
                    <p>
                      <span className="text-gray-500">Total:</span>{" "}
                      <span className="font-medium">
                        {formatRs(order.totalPrice)}
                      </span>
                    </p>
                    <p>
                      <span className="text-gray-500">SubTotal:</span>{" "}
                      <span className="font-medium">
                        {formatRs(order.subTotal)}
                      </span>
                    </p>
                    <p>
                      <span className="text-gray-500">Discount:</span>{" "}
                      <span className="font-medium">
                        {formatRs(order.discount || 0)}
                      </span>
                    </p>
                    <p>
                      <span className="text-gray-500">Paid:</span>{" "}
                      <span className="font-medium">
                        {formatRs(order.amountPaid)}
                      </span>
                    </p>
                    <p>
                      <span className="text-gray-500">Remaining:</span>{" "}
                      <span className="font-medium">
                        {formatRs(order.amountRemaining)}
                      </span>
                    </p>
                  </div>

                  {/* Items table (collapsible on small screens) */}
                  <details className="mt-3 group">
                    <summary className="cursor-pointer select-none list-none text-sm text-gray-600 hover:text-gray-800 flex items-center">
                      <span className="mr-2 group-open:rotate-90 transition-transform">▶</span>
                      Items ({order.items?.length || 0})
                    </summary>
                    <div className="mt-2 overflow-x-auto">
                      <table className="w-full text-xs sm:text-sm border border-gray-200 bg-white">
                        <thead className="bg-gray-100 text-gray-700">
                          <tr>
                            <th className="px-2 py-2 text-left">Product</th>
                            <th className="px-2 py-2 text-right">Unit Price</th>
                            <th className="px-2 py-2 text-right">Qty</th>
                            <th className="px-2 py-2 text-right">Total</th>
                          </tr>
                        </thead>
                        <tbody>
                          {order.items?.map((item, idx) => (
                            <tr key={idx} className="border-t">
                              <td className="px-2 py-2">{item.name}</td>
                              <td className="px-2 py-2 text-right">
                                {formatRs(Math.round(item.unitPrice))}
                              </td>
                              <td className="px-2 py-2 text-right">
                                {item.quantity}
                              </td>
                              <td className="px-2 py-2 text-right">
                                {formatRs(Math.round(item.totalPrice))}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </details>

                  {order.note && (
                    <p className="mt-3 text-gray-600 text-sm">
                      <span className="font-semibold">Note:</span> {order.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
}
        {/* Orders list */}
        {isPopupOpen && selectedOrder && (
        <PrintPopup
          onClose={closeInvoicePopup}
          data={mapOrderToInvoiceData(selectedOrder)}
          orderId={selectedOrder._id}
          createdAt={selectedOrder.createdAt}
        />
      )}

        {
  youGot && (
    <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-50 p-4 backdrop-blur-sm">
      {/* Modal Content */}
      <div className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
        
        {/* Header */}
        <div className="mb-6 flex items-start justify-between border-b border-gray-200 pb-3">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              You Received Payment
            </h2>
            <p className="text-sm text-gray-500">
              From: <span className="font-medium">{customer?.name}</span>
            </p>
          </div>
          <button
            onClick={() => setYouGot(false)}
            className="p-2 text-gray-500 transition-colors rounded-full hover:bg-gray-100 hover:text-gray-800"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={(e)=>handleYouGotPayment(e)}>
          {/* Amount Received Input */}
          <div>
            <label
              htmlFor="gotAmount"
              className="block text-sm font-medium text-gray-700"
            >
              Amount Received
            </label>
            <div className="relative mt-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="text-gray-500 sm:text-sm">Rs.</span>
              </div>
              <input
                type="number"
                id="gotAmount"
                value={gotAmount}
                onChange={(e) => setGotAmount(e.target.value)}
                className="block w-full rounded-md border-gray-300 py-2 pl-10 pr-4 text-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="0.00"
              />
            </div>
          </div>

          {/* Note Textarea */}
          <div>
            <label
              htmlFor="note"
              className="block text-sm font-medium text-gray-700"
            >
              Note (Optional)
            </label>
            <textarea
              id="note"
              rows="3"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="mt-1 px-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="e.g., Paid for monthly service"
            ></textarea>
          </div>

          {/* Return Amount (Calculated/Optional) */}
          <div>
            <label
              htmlFor="returnAmount"
              className="block text-sm font-medium text-gray-700"
            >
              Amount to Return (Change)
            </label>
            <div className="relative mt-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="text-gray-500 sm:text-sm">Rs.</span>
              </div>
              <input
                type="number"
                id="returnAmount"
                value={returnAmount}
                onChange={(e) => setReturnAmount(e.target.value)}
                className="block w-full rounded-md border-gray-300 bg-gray-50 py-2 pl-10 pr-4 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="0.00"
              />
            </div>
             <p className="mt-1 text-xs text-gray-500">
                Enter the change you are giving back to the customer.
              </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 border-t border-gray-200 pt-4">
            <button
              type="button"
              onClick={() => setYouGot(false)}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              
              className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Save Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

{
  youGive && (
    <div className="fixed inset-0 z-50 flex items-center justify-center  bg-opacity-50 p-4 backdrop-blur-sm">
      {/* Modal Content */}
      <div className="w-full max-w-md max-h-[90vh] scrollbar-hide overflow-y-auto rounded-lg bg-white p-6 shadow-xl">
        
        {/* Header */}
        <div className="mb-6 flex items-start justify-between border-b border-gray-200 pb-3">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">
              You Paid to Customer
            </h2>
            <p className="text-sm text-gray-500">
              To: <span className="font-medium">{customer?.name}</span>
            </p>
          </div>
          <button
            onClick={() => setYouGive(false)}
            className="p-2 text-gray-500 transition-colors rounded-full hover:bg-gray-100 hover:text-gray-800"
          >
            <FaTimes size={20} />
          </button>
        </div>

        {/* Form */}
        <form className="space-y-6" onSubmit={(e) => handleYouGivePayment(e)}>
          {/* Amount To Pay Input */}
          <div>
            <label
              htmlFor="giveAmount"
              className="block text-sm font-medium text-gray-700"
            >
              Amount to Pay
            </label>
            <div className="relative mt-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="text-gray-500 sm:text-sm">Rs.</span>
              </div>
              <input
                type="number"
                id="giveAmount"
                value={giveAmount}
                onChange={(e) => setGiveAmount(e.target.value)}
                className="block w-full rounded-md border-gray-300 py-2 pl-10 pr-4 text-lg shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                placeholder="0.00"
                min="0"
              />
            </div>
          </div>

          {/* Note Textarea */}
          <div>
            <label
              htmlFor="giveNote"
              className="block text-sm font-medium text-gray-700"
            >
              Note (Optional)
            </label>
            <textarea
              id="giveNote"
              rows="3"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="mt-1 px-2 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
              placeholder="e.g., Cash paid back to customer"
            ></textarea>
          </div>

          {/* Helpful Breakdown (client-side preview, optional) */}
          <div className="rounded-md bg-gray-50 p-3 text-sm text-gray-700 border border-gray-200">
            {/*
              These are preview calculations only. The server will:
              - Use Returnable first
              - Reduce totalReceived by full giveAmount
              - Any extra becomes off-order due (affects totalRemaining)
            */}
            <div className="flex justify-between">
              <span>Available Returnable</span>
              <span className="font-medium">
                Rs. {Number(Math.round(customer?.totalReturnable) || 0).toLocaleString()}
              </span>
            </div>

            {/* Derived preview */}
            {(() => {
              const availableReturnable = Number(customer?.totalReturnable || 0);
              const give = Number(giveAmount || 0);
              const usedFromReturnable = Math.min(give, availableReturnable);
              const extraBeyondReturnable = Math.max(0, give - availableReturnable);

              return (
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between">
                    <span>Will deduct from Returnable</span>
                    <span className="font-medium">
                      Rs. {usedFromReturnable.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Extra beyond Returnable (becomes due)</span>
                    <span className={`font-medium ${extraBeyondReturnable > 0 ? 'text-red-600' : ''}`}>
                      Rs. {extraBeyondReturnable.toLocaleString()}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-gray-500">
                    Note: We always deduct from Returnable first. Any extra paid increases the customer’s due (off-order), which you’ll see reflected in Total Remaining after save.
                  </p>
                </div>
              );
            })()}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-4 border-t border-gray-200 pt-4">
            <button
              type="button"
              onClick={() => setYouGive(false)}
              className="rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!giveAmount || Number(giveAmount) <= 0}
              className="inline-flex justify-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-60"
            >
              Save Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
      </div>
    </div>
  );
}

// Small reusable stat card
function StatCard({ label, value, positive, negative, warn, tone }) {
  const color =
    tone === "positive" || positive
      ? "text-green-600"
      : tone === "negative" || negative
      ? "text-red-600"
      : warn
      ? "text-orange-600"
      : "text-gray-900";

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm ring-1 ring-gray-100">
      <p className="text-xs uppercase text-gray-500">{label}</p>
      <p className={`mt-1 font-semibold ${color}`}>{value}</p>
    </div>
  );
}

// Skeleton for orders
function OrderSkeleton() {
  return (
    <div className="space-y-4">
      {[0, 1].map((k) => (
        <div key={k} className="border rounded-lg p-4 bg-gray-50 border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-2 mb-3">
            <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-2/3 animate-pulse" />
            <div className="h-4 bg-gray-200 rounded w-1/3 animate-pulse" />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
            <div className="h-3 bg-gray-200 rounded w-2/3 animate-pulse" />
            <div className="h-3 bg-gray-200 rounded w-1/3 animate-pulse" />
            <div className="h-3 bg-gray-200 rounded w-1/2 animate-pulse" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default CustomerDetails;
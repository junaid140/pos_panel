import React, { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";
import CloseIcon from "@mui/icons-material/Close";
import cashlogo from "../../assets/images/cash.jpeg";
import banklogo from "../../assets/images/bank.jpeg";
import { useDispatch, useSelector } from "react-redux";
import { createOrder } from "../../api/orderEndPoints";
import { hadleApiError } from "../../utils/ErrorHandler";
import { toast } from "react-toastify";
import { refreshProducts } from "../../redux/ProductSlice";
import Loader from "./Loader";
import PrintPopup from "./PrintPopup";
import { useInvoiceActions } from "../../utils/useInvoiceActions";
import { clearCart } from "../../redux/CartSlice";

function FinalPayment({
  setPaymentMenu,
  setCustomerNo,
  customer,
  setCustomer,
  setCustomerName,
  setQuery,
  subTotal,
  setSubTotal,
  payMethod,
  setPayMethod,
  setShowPay,
  note,
  customerNo,
  customerName,
  setNote,
}) {
  const [inputAmount, setInputAmount] = useState("");
  const [returnAmount, setReturnAmount] = useState(0);
  const [active, setActive] = useState("");
  const [discount, setDiscount] = useState("");
  const [discountVal, setDiscountVal] = useState(0);
  const [discountPopUp, setDiscountPopUp] = useState(false);
  const [orderConfirm, setOrderConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [useReturnable, setUseReturnable] = useState(false);

const [apiRes,setApiRes] = useState([])
  const { handlePrint, handleDownloadPDF } = useInvoiceActions();

  const { totalPrice, cartProducts, totalQuantity } = useSelector(
    (state) => state.cart
  );
  const dispatch = useDispatch();

  const handleCharacter = (char) => {
    setInputAmount((prev) => prev + char);
  };

  const handleClear = () => {
    setInputAmount("");
  };

  const deleteCharacter = () => {
    setInputAmount((prev) => prev.slice(0, -1));
  };

  const handleDiscount = () => {
    if (active === "in") {
      const flatDiscount = totalPrice - discount;
      setDiscountVal(discount);
      setSubTotal(flatDiscount);
    } else if (active === "out") {
      const perDiscount = (totalPrice - (totalPrice * discount) / 100).toFixed(
        2
      );
      setDiscountVal(`${discount}%`);
      setSubTotal(perDiscount);
    }
    setDiscountPopUp(false);
  };

  const handleBankMethod = () => {
    setPayMethod("bank");
    setReturnAmount(0);
    setInputAmount(subTotal);
  };

  const handleCash = () => {
    setPayMethod("cash");
  };

  const handleCashReturn = () => {
    const cashReturned = inputAmount - subTotal;
    setReturnAmount(cashReturned);
  };

  useEffect(() => {
    handleCashReturn();
  }, [inputAmount, subTotal]);

  const handleUseReturnable = () => {
    setUseReturnable(true);
    toast.info("Return Amount Used");
    setInputAmount(subTotal);
  };

  const confirmPayment = async () => {
    if (!inputAmount || !customerNo || !customerName) {
      return toast.error("Missing Fields");
    }

    const finalDiscount = (totalPrice - subTotal).toFixed(2);
    setLoading(true);

    try {
      const res = await createOrder({
        customerNo,
        customerName,
        items: cartProducts,
        discount: Math.round(finalDiscount),
        totalPrice: Math.round(totalPrice),
        subTotal: Math.round(subTotal),
        paymentMethod: payMethod,
        cashIn: inputAmount,
        note,
        totalQuantity,
        useReturnable,
      });

console.log("cro",res)
setApiRes(res)

      toast.success("Order Created");
      setQuery("");
      // setCustomer(null);
      setOrderConfirm(true);
      dispatch(refreshProducts());


    } catch (error) {
      hadleApiError(error);
    } finally {
      setLoading(false);
    }


  };


  if (loading) {
    return (
      <div className="absolute left-0 top-0 z-50 w-full h-screen flex items-center justify-center">
        <Loader />
      </div>
    );
  }
  const setOnClose =()=>{
    setOrderConfirm(false)
    setShowPay(false)
    dispatch(clearCart())
    setCustomer(null)
  }

  return (
    <div className="w-full h-full overflow-hidden bg-white flex flex-col">
      <div className="w-full px-4 py-4 font-bold border-b border-b-gray-400 text-lg flex justify-between items-center">
        <h2>Order Payment</h2>
        <FaTimes
          onClick={() => setShowPay(false)}
          className="cursor-pointer text-xl"
        />
      </div>

      <div className="w-11/12 mx-auto py-1 text-[#19191C] bg-[#F8F9FD] px-3 m-2">
        <p className="flex justify-between text-xs font-semibold">
          Total Amount<span>Rs: {Math.round(totalPrice)}</span>
        </p>
        <p className="flex justify-between text-xs font-semibold">
          Discount <span className="text-red-500">-Rs: {discountVal}</span>
        </p>
        <p className="flex justify-between text-sm font-bold">
          SubTotal{" "}
          <span className="text-green-500">Rs: {Math.round(subTotal)}</span>
        </p>
      </div>

      <div className="w-11/12 mx-auto py-1 px-3">
        <h2 className="font-bold text-lg">Payment Method</h2>
        <div className="flex gap-x-5 mt-2">
          <img
            onClick={handleCash}
            className={`w-12 cursor-pointer border-2 p-2 rounded-md border-gray-500 h-12 object-contain ${
              payMethod === "cash" ? "border-orange-500" : ""
            }`}
            src={cashlogo}
            alt="cash"
          />
          <img
            onClick={handleBankMethod}
            className={`w-12 cursor-pointer border-2 p-2 rounded-md border-gray-500 h-12 object-contain ${
              payMethod === "bank" ? "border-orange-500" : ""
            }`}
            src={banklogo}
            alt="bank"
          />
        </div>
      </div>

      <div className="w-11/12 mx-auto py-3 px-3">
        <div className="flex justify-between">
          <h2 className="font-bold text-lg">Input Amount</h2>
          <div className="flex gap-x-3">
            <p>Returnable: {Math.round(customer?.totalReturnable || 0)}</p>
            {customer?.totalReturnable > 0 ? (
              <button
                onClick={handleUseReturnable}
                className="px-2 bg-orange-50 font-semibold rounded text-orange-500"
              >
                {useReturnable ? "Used" : "Use"}
              </button>
            ) : (
              <button
                disabled
                className="px-2 bg-orange-50 font-semibold rounded text-orange-500 line-through"
              >
                Use
              </button>
            )}
          </div>
        </div>

        <div className="flex gap-x-2 mt-2">
          <input
            value={inputAmount}
            onChange={(e) => setInputAmount(e.target.value)}
            type="number"
            placeholder="Cash In"
            className="w-full bg-[#F8F9FD] font-semibold px-2 py-2 text-center rounded-full outline-none"
          />
          <p className="w-full text-blue-500 text-xl bg-[#F8F9FD] py-2 font-semibold px-2 text-center rounded-full">
            {Math.round(returnAmount)}
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-4">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((num) => (
            <p
              key={num}
              onClick={() => handleCharacter(num.toString())}
              className="bg-[#F8F9FD] font-bold cursor-pointer p-2 text-center rounded-full"
            >
              {num}
            </p>
          ))}
          <button
            onClick={handleClear}
            className="bg-[#FFF5EE] text-[#FF5C00] font-bold p-2 rounded-full"
          >
            C
          </button>
          <button
            onClick={deleteCharacter}
            className="bg-[#FFF5EE] text-[#FF5C00] p-2 rounded-full"
          >
            <CloseIcon fontSize="medium" />
          </button>
        </div>

        <div className="flex justify-between mt-4 gap-x-3">
          <button
            onClick={() => setDiscountPopUp(true)}
            className="font-bold text-sm bg-[#19191C] p-3 w-full text-white rounded-md"
          >
            Discount
          </button>
          <button
            onClick={confirmPayment}
            className="text-sm font-bold w-full text-white rounded-md bg-gradient-to-b from-orange-400 to-orange-600"
          >
            Done
          </button>
        </div>
      </div>

      {discountPopUp && (
        <div className="fixed left-1/2 -translate-x-1/2 top-1/3 rounded-md w-11/12 sm:w-4/12 bg-white shadow-2xl z-40">
          <h1 className="flex justify-between items-center w-full px-5 py-3 border-b border-b-gray-300 text-lg font-semibold">
            Add a Discount
            <FaTimes
              className="cursor-pointer text-xl"
              onClick={() => setDiscountPopUp(false)}
            />
          </h1>
          <div className="flex gap-x-2 justify-between px-3 py-2">
            <button
              onClick={handleDiscount}
              onFocus={() => setActive("in")}
              className="w-full bg-yellow-500 text-white py-2 text-lg font-semibold rounded-md"
            >
              Flat
            </button>
            <button
              onClick={handleDiscount}
              onFocus={() => setActive("out")}
              className="w-full bg-red-500 text-white py-2 text-lg font-semibold rounded-md"
            >
              Percentage
            </button>
          </div>
          <input
            value={discount}
            placeholder="Enter discount..."
            onChange={(e) => setDiscount(e.target.value)}
            type="number"
            className="w-11/12 border border-gray-300 outline-none m-3 rounded-full p-3 text-lg"
          />
        </div>
      )}

      {(orderConfirm || discountPopUp) && (
        <div className="fixed inset-0 backdrop-blur-[6px] z-30"></div>
      )}

      {orderConfirm && (
    <PrintPopup
  onClose={setOnClose}
  data={{
    items: cartProducts.map((item) => ({
      name: item.name,
      price: Math.round(item.totalPrice),
      quantity: item.quantity,
    })),
    total: Math.round(subTotal),
    discount: discountVal,
    note,
    method: payMethod,
    customerName,
    customerNo,
  }}
  orderId={apiRes.data?._id} // 👈 from API response
  createdAt={apiRes.data?.createdAt} // 👈 if available
/>
      )}
    </div>
  );
}

export default FinalPayment;

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  decreaseQuantity,
  increaseQuantity,
} from "../../redux/CartSlice";
import { FiPlus, FiMinus } from "react-icons/fi";
import CloseIcon from "@mui/icons-material/Close";
import FinalPayment from "./FinalPayment";
import { createOrder } from "../../api/orderEndPoints";
import { hadleApiError } from "../../utils/ErrorHandler";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import CustomerSelect from "./CustomerSelect";

function PaymentOrder({setPaymentMenu}) {
  const { cartProducts, totalQuantity, totalPrice } = useSelector(
    (state) => state.cart
  );
  const [addNote, setAddNote] = useState(false);
  const [note, setNote] = useState("");
  const [showPay, setShowPay] = useState(false);
  const [payMethod, setPayMethod] = useState("cash");
  const [customer, setCustomer] = useState(null);
  const [subTotal, setSubTotal] = useState(totalPrice);
    const [query, setQuery] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

 

 

  const handlePayNow = () => {
    if (!customer?.phone || !customer?.name) {
      return toast.error("Missing fields");
    }
    if (totalPrice <= 0) {
      return toast.error("Please Purchase some Products");
    }

    for (let item of cartProducts) {
      if (item.quantity > item.stock) {
        return toast.error(
          ` ${item.name} has insufficient stock`
        );
      }
    }



    setSubTotal(totalPrice);
    setShowPay(true);
  };

  const handlePayLater = async () => {
    if (!customer?.phone || !customer?.name) {
      return toast.error("Missing fields");
    }
    if (totalPrice <= 0) {
      return toast.error("Please Purchase some Products");
    }

    setPayMethod("payLater");
    try {
      const res = await createOrder({
        customerNo: customer.phone,
        customerName: customer.name,
        items: cartProducts,
        discount: 0,
        totalPrice:totalPrice,
        subTotal: totalPrice,
        paymentMethod: "payLater",
        cashIn: 0,
        note,
        totalQuantity,
      });

      toast.info("Payment will be paid later");
      if (res.data.success) {
        dispatch(clearCart());
        setCustomer(null);
        setNote("");
        navigate("/dashboard");
      }
    } catch (error) {
      hadleApiError(error);
    }
  };

  return (
    <div className="w-full flex flex-col h-full  shadow-md ">
      {/* Customer Info */}
      <div className="flex flex-col gap-y-2.5 w-10/12 mx-auto mt-4">
        <h2 className="font-bold text-lg md:text-sm md:text-[1rem] lg:text-lg text-[#19191C] ">
          Customer Information
        </h2>
        <form className="flex flex-col gap-y-3">
          {/* Customer Number Search */}
          <CustomerSelect query={query} setQuery={setQuery} customer={customer} setCustomer={setCustomer} />

          {/* Customer Name */}
          <input
            type="text"
            value={customer?.name || ""}
            onChange={(e) =>
              setCustomer({ ...(customer || {}), name: e.target.value })
            }
            placeholder="Customer Name"
            className="border border-[#E4E4E4] outline-none w-full rounded-4xl py-1 px-3 text-[#464545] text-sm"
          />

           <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write your note here"
              className="w-full mx-auto border outline-none p-1 mt-2 border-[#E4E4E4]  rounded text-sm"
            ></textarea>
        </form>

        {/* Overlay */}
        {(addNote || showPay) && (
          <div
            className={`fixed inset-0  bg-[rgba(81,77,77,0.5)] backdrop-blur-[4px] transition-opacity duration-500 z-30 ${
              addNote || showPay
                ? "opacity-100"
                : "opacity-0 pointer-events-none"
            }`}
          ></div>
        )}

       
      </div>

      {/* Order Details */}
      <div className="flex flex-col gap-y-2.5 overflow-x-hidden w-11/12 mx-auto mt-2 ">
        <h2 className="font-bold text-lg md:text-sm md:text-[1rem] lg:text-lg text-[#19191C]">Order Details</h2>

        <div className="flex flex-col gap-y-3 max-h-72 md:max-h-48 overflow-y-scroll">
          {cartProducts.map((p, i) => (
            <div
              key={i}
              className="flex items-center  border-b-2 border-b-gray-400 py-2 px-2 gap-x-2"
            >
              {/* product image */}
              <img
                className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                src={p.productImage}
                alt=""
              />

              {/* details */}
              <div className="flex flex-col  gap-y-2 w-full min-w-0">
                <h2 className="text-xs md:text-sm font-semibold text-gray-800 text-start break-words">
                  {p.name}
                </h2>

                <div className="flex items-start lg:items-center justify-between flex-col lg:flex-row gap-y-1 min-w-0">
                  <p className="text-orange-500 text-start text-sm md:text-sm font-bold flex-shrink-0">
                    Rs: {Math.round(p.totalPrice)}
                  </p>

                  <div className="flex gap-x-2 text-lg items-center justify-end flex-shrink-0">
                    <p
                      onClick={() => dispatch(decreaseQuantity(p._id))}
                      className="w-6 h-6 flex justify-center items-center 
                  bg-[#E4E4E4] rounded-full cursor-pointer font-medium leading-none"
                    >
                      <FiMinus className="text-sm" />
                    </p>

                    <p className="text-sm md:text-lg font-medium w-5 text-center">
                      {p.quantity}
                    </p>

                    <p
                      onClick={() => dispatch(increaseQuantity(p._id))}
                      className=" w-6 h-6 flex justify-center items-center 
                  bg-black text-white rounded-full cursor-pointer font-medium leading-none"
                    >
                      <FiPlus className="text-sm" />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Section */}
      <div className="flex mt-2 flex-col gap-y-2.5 w-10/12 mx-auto ">
        <p className="w-full flex justify-between">
          <span className="text-sm text-[#828487]">Total Price</span>
          <span className="text-orange-500 text-lg font-bold">
            Rs:{Math.round(totalPrice)}
          </span>
        </p>
        <div className="flex w-full gap-x-2 justify-center items-center">
          <button
            onClick={handlePayNow}
            className="w-full text-center h-10  rounded-4xl font-semibold text-sm md:text-lg cursor-pointer bg-[#FF5C00] text-white"
          >
            Pay Now
          </button>
          <button
            onClick={handlePayLater}
            className="w-full text-center h-10 rounded-4xl font-semibold text-sm md:text-lg cursor-pointer bg-[#3c00ff] text-white"
          >
            Pay Later
          </button>
        </div>
      </div>

      {/* Final Payment Drawer */}
      {showPay && (
        <div className="w-full md:w-4/12  top-0 h-screen right-0 absolute shadow-2xl z-30">
          <FinalPayment
            setPaymentMenu={setPaymentMenu}
            setQuery={setQuery} 
            subTotal={subTotal}
            setSubTotal={setSubTotal}
            payMethod={payMethod}
            setPayMethod={setPayMethod}
            setNote={setNote}
            setShowPay={setShowPay}
            note={note}
            customer={customer}
            setCustomer={setCustomer}
            customerNo={customer?.phone || ""}
            setCustomerNo={(phone) =>
              setCustomer({ ...(customer || {}), phone })
            }
            setCustomerName={(name) =>
              setCustomer({ ...(customer || {}), name })
            }
            customerName={customer?.name || ""}
          />
        </div>
      )}
    </div>
  );
}

export default PaymentOrder;

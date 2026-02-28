import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartProducts: [],
  totalPrice: 0,
  subTotal:0,
  totalQuantity: 0,
  discount: 0,
};

const CartSlice = createSlice({
  name: "CartProducts",
  initialState,
  reducers: {
    addToCart(state, action) {
      const newItem = action.payload;
      const unit = Number(newItem.price - (newItem.price * newItem.discount) / 100);
      const existing = state.cartProducts.find((it) => it._id === newItem._id);

      if (existing) {
        existing.quantity += 1;
        existing.totalPrice = existing.unitPrice * existing.quantity;
      } else {
        state.cartProducts.push({
          _id: newItem._id,
          name: newItem.name,
          unitPrice: unit,
          productImage: newItem.productImage,
          quantity: 1,
          stock:newItem.stock,
          totalPrice: unit,
        });
      }

      // keep cart totals in sync (safe and simple)
      state.totalQuantity = state.cartProducts.reduce(
        (sum, p) => sum + p.quantity,
        0
      );
      state.totalPrice = state.cartProducts.reduce(
        (sum, p) => sum + p.totalPrice,
        0
      );
    },
    increaseQuantity(state, action) {
      const id = action.payload;
      const item = state.cartProducts.find((p) => p._id === id);

      if (item) {
        item.quantity += 1;
        item.totalPrice = item.unitPrice * item.quantity;
      }

      state.totalQuantity = state.cartProducts.reduce(
        (sum, p) => sum + p.quantity,
        0
      );
      state.totalPrice = state.cartProducts.reduce(
        (sum, p) => sum + p.totalPrice,
        0
      );
    },
    decreaseQuantity(state, action) {
      const id = action.payload;
      const item = state.cartProducts.find((p) => p._id === id);

      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
          item.totalPrice = item.unitPrice * item.quantity;
        } else {
          // remove item completely if quantity goes to 0
          state.cartProducts = state.cartProducts.filter((p) => p._id !== id);
        }
      }

      // Recalculate totals correctly (use + not -)
      state.totalQuantity = state.cartProducts.reduce(
        (sum, p) => sum + p.quantity,
        0
      );
      state.totalPrice = state.cartProducts.reduce(
        (sum, p) => sum + p.totalPrice,
        0
      );
     
    },
     clearCart(state){
        state.cartProducts = [],
        state.totalPrice = 0,
        state.totalQuantity= 0
      },
      setSubTotal(state,action){
        state.subTotal = action.payload
      }
  },
});

export const { addToCart, increaseQuantity, decreaseQuantity,clearCart,setSubTotal } =
  CartSlice.actions;

export default CartSlice.reducer;

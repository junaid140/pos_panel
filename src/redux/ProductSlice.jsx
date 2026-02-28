import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    products:[],
    refresh:false,
    searchTerm:'',
    searchedProducts:[]

}

const ProductSlice = createSlice({
    name:"Products",
    initialState,
    reducers:{
        setProducts(state,action){
            state.products = action.payload
            state.searchedProducts = action.payload
        },
        refreshProducts(state){
            state.refresh = !state.refresh
        },
        searchProducts(state,action){
            state.searchTerm = action.payload.trim();
      if (state.searchTerm === '') {
        // empty -> show all
        state.searchedProducts = state.products;
      } else {
        state.searchedProducts = state.products.filter(p =>
          p.name.toLowerCase().includes(state.searchTerm.toLowerCase())
        );
      }
        }
    }
})

export const {setProducts,refreshProducts,searchProducts}=ProductSlice.actions

export default ProductSlice.reducer
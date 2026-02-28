import {configureStore} from '@reduxjs/toolkit'
import ProductSlice from './ProductSlice'
import CategorySlice from './CategorySlice'
import CartSlice from './CartSlice'

const store = configureStore({
    reducer:{
        product:ProductSlice,
        category:CategorySlice,
        cart:CartSlice
    }
})

export default store
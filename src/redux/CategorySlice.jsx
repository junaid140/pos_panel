import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    categories:[],
    selectedCategory:"All",
    selectedSubCategory:"All"
}

const CategorySlice = createSlice({
    name:'Categories',
    initialState,
    reducers:{
        setCategories(state,action){
            state.categories =action.payload
        },
        setSlectedCategory(state,action){
            state.selectedCategory=action.payload
            state.selectedSubCategory = 'All'
        },
        setSlectedSubCategory(state,action){
            state.selectedSubCategory=action.payload
        }

    }
})

export const {setCategories,setSlectedCategory,setSlectedSubCategory}=CategorySlice.actions

export default CategorySlice.reducer
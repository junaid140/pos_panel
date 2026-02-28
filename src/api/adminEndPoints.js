import axiosIntance from "./apiInstance"

export const addReception = (credientials)=>{
    return axiosIntance.post('/api/admin/add-reception',credientials)
}

export const addProduct = (productDetails)=>{
    return axiosIntance.post('/api/admin/add-product',productDetails)
}

export const addStock = (id,quantity)=>{
    return axiosIntance.post(`/api/admin/product/${id}`,quantity)
}

export const createCategory = (formData)=>{
    return axiosIntance.post('/api/admin/create-category',formData)
}
export const createSubCategory = (payload)=>{
    return axiosIntance.post('/api/admin/create-subCategory',payload)
}
export const updateCategory = (id,formData)=>{
    return axiosIntance.put(`/api/admin/update-category/${id}`,formData)
}
export const deleteCategory = (id)=>{
    return axiosIntance.delete(`/api/admin/delete-category/${id}`)
}
export const deleteSubCategory = (id, name) => {
  return axiosIntance.delete(
    `/api/admin/delete-subCategory/${id}/subCategory`,
    { data: { name } }   // 👈 must wrap in data
  );
};
export const updateSubCategory= (id,{oldName,newName})=>{
    return axiosIntance.put(`/api/admin/update-subCategory/${id}/subCategories`,{oldName,newName})
}
import axiosIntance from "./apiInstance"

export const createOrder = (orderDetails)=>{
    return axiosIntance.post('/api/user/create-order',orderDetails)
}

export const showOrders = ()=>{
    return axiosIntance.get('/api/user/get-orders')
}
export const updateOrder = (id,returnAmount)=>{
    return axiosIntance.put(`/api/user/updateOrder/${id}`,{returnAmount})
}
export const deleteOrder = (id)=>{
    return axiosIntance.delete(`/api/user/deleteOrder/${id}`)
}
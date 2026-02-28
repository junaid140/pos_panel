import axiosIntance from "./apiInstance"

export const getCustomers = ()=>{
    return axiosIntance.get('/api/user/allCustomers')
}

export const getCustomerOrders = (id)=>{
    return axiosIntance.get(`/api/user/get-customer-orders/${id}`)
}
export const getCustomerLadger = (id)=>{
    return axiosIntance.get(`/api/user/get-customer-ladger/${id}`)
}

export const addCustomers =(customer)=>{
    return axiosIntance.post('/api/user/add-customer',customer)
}
export const deleteCustomer = (id)=>{
    return axiosIntance.delete(`/api/user/delete-customer/${id}`)
}
export const updateCustomer = (id,name,phone,address)=>{
    return axiosIntance.put(`/api/user/update-customer/${id}`,{name,phone,address})
}

export const youGotPayment = (id,gotPayment,note,returnAmount)=>{
    return axiosIntance.post(`/api/user/customer/payment-yougot/${id}`,{gotPayment,note,returnAmount})
}
export const youGivePayment = (id,givePayment,note)=>{
    return axiosIntance.post(`/api/user/customer/payment-yougive/${id}`,{givePayment,note})
}
export const CustomerPaymentHistory = (id)=>{
    return axiosIntance.get(`/api/user/customer/history/${id}`)
}

export const getCustomer = (id) =>{
    return axiosIntance.get(`/api/user/customer/${id}`)
}
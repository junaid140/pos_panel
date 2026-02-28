import axiosIntance from "./apiInstance"

export const login = (credentials)=>{
   return axiosIntance.post('/api/user/login',credentials)
}
export const AllProducts = ()=>{
   return axiosIntance.get('/api/user/getproducts')
}
export const AllCategories = ()=>{
   return axiosIntance.get('/api/user/getcategories')
}

export const getSystemLadger = ()=>{
   return axiosIntance.get('/api/user/systemLadger')
}
export const systemLedgerFilter = (filter) => {
  return axiosIntance.get(`/api/user/system-ledger/${filter}`);
};

export const userLogout = ()=>{
   return axiosIntance.post('/api/user/logout')
}


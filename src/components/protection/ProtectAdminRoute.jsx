import React from 'react'
import { Navigate } from 'react-router-dom';

function ProtectAdminRoute({children,roles}) {
    const user = JSON.parse(localStorage.getItem("user"))
    
    if(!user){
        return <Navigate to="/" replace />;
    }
    if(roles && !roles.includes(user.role)){
        return <Navigate to="/unauthorized" replace />;
    }
  return children
}

export default ProtectAdminRoute
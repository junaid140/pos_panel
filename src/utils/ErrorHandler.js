import { toast } from "react-toastify";

export const hadleApiError = (error)=>{
    if(error.response){
        const statusCode = error.response.status

            switch (statusCode) {
        case 400:
            toast.error(error.response.data?.message)
            break;
        case 401:
            toast.error(error.response.data?.message)
            break;
        case 403: 
            toast.error("Access Denied")
            break;
        case 404:
            toast.error(error.response.data?.message)
            break;
        case 409:
            toast.error(error.response.data?.message)
            break;
        case 500:
            toast.error("Server Error")
            break;
        default:
            toast.error("Unexpected error:", error.response.data?.message || error.message);
        }
    }else if (error.request) {
    toast.error("No response from server. Please check your connection.");
  } else {
    toast.error("Request setup error:", error.message);
    console.log("Request setup error:", error.message);
  }
}



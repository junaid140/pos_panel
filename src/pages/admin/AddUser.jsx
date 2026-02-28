import React, { useRef, useState } from "react";
import { addReception } from "../../api/adminEndPoints";
import { hadleApiError } from "../../utils/ErrorHandler";
import { toast } from "react-toastify";

function AddUser() {
  const [userName, setUserName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [profileImage, setProfilePicture] = useState(null);
  const [loading,setLoading]= useState(false)
          
  const  receptionFile = useRef(null)
  
  
  const handleAddReception = async (e) => {
    e.preventDefault();
    try {
      setLoading(true)
      const formData = new FormData();

      formData.append("userName", userName);
      formData.append("phone", phone);
      formData.append("password", password);
      formData.append("profileImage", profileImage);

      const res = await addReception(formData);
      toast.success("Reception user added successfully");
      console.log(res);

      // reset form
      setUserName("");
      setPhone("");
      setPassword("");
      setProfilePicture(null);
      if(receptionFile.current){
        receptionFile.current.value = ""
      }
    } catch (error) {
      hadleApiError(error);
    } finally{
      setLoading(false)
    }
  };

  return (
    <div className="h-full flex flex-col md:flex-row gap-6 p-4 md:p-6 w-full">
      {/* Form */}
      <form
        onSubmit={handleAddReception}
        className="flex flex-col gap-y-4 w-full md:w-5/12 bg-white shadow-sm rounded-lg p-4"
      >
        <h2 className="font-bold text-xl md:text-2xl">Add Reception User</h2>

        <div className="flex flex-col gap-y-1">
          <label className="text-gray-600 text-sm font-medium">User Name:</label>
          <input
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            type="text"
            className="outline-none p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400"
            placeholder="Enter Name"
            required
          />
        </div>

        <div className="flex flex-col gap-y-1">
          <label className="text-gray-600 text-sm font-medium">Phone:</label>
          <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            type="tel"
            className="outline-none p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400"
            placeholder="Enter Phone"
            required
          />
        </div>

        <div className="flex flex-col gap-y-1">
          <label className="text-gray-600 text-sm font-medium">Password:</label>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            className="outline-none p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-orange-400"
            placeholder="Enter Password"
            required
          />
        </div>

        <div className="flex flex-col gap-y-1">
          <label className="text-gray-600 text-sm font-medium">Profile Picture:</label>
          <input ref={receptionFile}
            onChange={(e) => setProfilePicture(e.target.files[0])}
            type="file"
            accept="image/*"
            className="cursor-pointer w-full text-sm border border-gray-200 rounded-lg file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:bg-orange-100 file:text-orange-600 hover:file:bg-orange-200"
          />
        </div>

        <button
          type="submit"
          className="bg-orange-500 px-6 py-3 rounded-lg text-white font-semibold hover:bg-orange-600 transition w-full md:w-1/3 self-end"
        >
          {loading ? '+Adding...':'+Add'}
        </button>
      </form>

      {/* Right section */}
      <div className="flex-1 bg-white shadow-sm rounded-lg p-4">
        <h2 className="font-bold text-xl md:text-2xl">Top Selling Users</h2>
        {/* Placeholder for future content */}
        <p className="text-gray-500 mt-4">No data available yet.</p>
      </div>
    </div>
  );
}

export default AddUser;

import React, { useState } from 'react'
import logo from '../../assets/images/logo icon.webp'
import { FaEye, FaEyeDropper, FaLock, FaLockOpen, FaUser } from 'react-icons/fa'
import { login } from '../../api/receptionEndPoints'
import { hadleApiError } from '../../utils/ErrorHandler'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import Loader from '../dashbord/Loader'

function Login() {

  const [showPassword,setShowPassword]= useState(false)
  const [userName,setUserName] = useState('')
  const [password,setPassword] = useState('')
  const [loading,setLoading] = useState(false)

  const navigate = useNavigate()
  const hanleLogin = async(e)=>{
    e.preventDefault()
    try {
      setLoading(true)
      const res = await login({userName,password})
      console.log(res.data)
      const resposeData = res.data
      const userdata = resposeData.data
      toast.success("Logged in Successfully")
      const { accessToken, ...safeUser } = userdata;

      localStorage.setItem('user',JSON.stringify(safeUser))
      localStorage.setItem('accessToken',userdata.accessToken)
      if(resposeData.success){
        setPassword('')
        setUserName('')
      }
      if(userdata.role === 'admin'){
        navigate('/admin')
      } else if(userdata.role === 'reception') {
        navigate('/dashboard')

      }
      console.log(userdata)
    } catch (error) {
      hadleApiError(error)
    } finally{
      setLoading(false)
    }
  }

    //  if (loading) {
    //     return (
    //       <div className="h-screen flex items-center justify-center">
    //         <Loader />
    //       </div>
    //     );
    //   }

  

  return (
    <div className='mt-16 '>
      <img src={logo} className='w-10 h-10 rounded-[50%] mx-auto  my-2' alt="" />
      <div className='my-3'>

      <h2 className='font-semibold text-2xl  text-center'>Login form</h2>
      <form onSubmit={(e)=>hanleLogin(e)} className='my-5 flex flex-col  mx-auto gap-y-6 w-10/12'>
        <div className=''>
          <label className='text-gray-800/70 ml-2 text-sm font-medium'>Username</label>
          <div className=' flex gap-x-5 ml-2 items-center py-1 px-2 border border-gray-200 rounded-4xl'>
            <FaUser className='ml-3'/>
            <input type="text" value={userName} onChange={(e)=>setUserName(e.target.value.replace(/\s/g, ""))} className='w-full text-gray-800/70 ml-2 text-lg outline-none border-none' placeholder='Enter your username'/>
          </div>
        </div>
        <div className=''>
          <label className='text-gray-800/70 ml-2 text-sm font-medium'>Password</label>
          <div className=' flex gap-x-5 ml-2 items-center py-1 px-2 border border-gray-200 rounded-4xl'>
            
            {showPassword ? <FaLockOpen  className='ml-3 cursor-pointer' onClick={()=>setShowPassword(p=>!p)}/>:
              <FaLock className='ml-3 cursor-pointer' onClick={()=>setShowPassword(p=>!p)} />
              }
            {showPassword ? 
            <input type="text" value={password} onChange={(e)=>setPassword(e.target.value)}   className='w-full  text-gray-800/70 ml-2 text-lg outline-none border-none' placeholder='Enter your password'/>
            :
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}  className='w-full text-gray-800/70 ml-2 text-lg outline-none border-none' placeholder='Enter your password'/>

          }
           
          
          </div>
        </div>
        <p className='text-orange-700 ml-2 text-lg font-medium cursor-pointer hover:text-orange-500 transition-all duration-300 delay-75 ease-in'>Forget password?</p>
        <button
  type="submit"
  disabled={loading}
  className={`w-8/12 mx-auto text-center py-3 rounded-4xl text-white font-medium text-xl
  transition-all duration-300 ease-in
  ${loading ? "bg-orange-300 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-700"}`}
>
  {loading ? (
    <div className="flex items-center justify-center gap-2">
      <Loader />
      <span>Logging in...</span>
    </div>
  ) : (
    "Login"
  )}
</button>
        {/* <button type='submit' className='w-8/12 mx-auto text-center bg-orange-500 py-3 rounded-4xl text-white font-medium text-xl cursor-pointer hover:bg-orange-700 transition-all duration-300 delay-75 ease-in'>Login</button> */}
      </form>
      </div>
    </div>
  )
}

export default Login
import axios from 'axios'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { UseAppContext } from '../context/AppContext'
import { toast } from 'react-toastify'

function Login({setOpenSignUp,setOpenSignIn}) {
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')

  const {backend_Url,setUser,login} = UseAppContext()
  const handleLogin = async(e)=>{
    try {
      e.preventDefault()
      const formData = new FormData()
      formData.append('email',email)
      formData.append('password',password)
      const {data}= await axios.post(backend_Url + '/api/users/login',formData)
      console.log(data);
      if(data.success){
        toast.success("login Successfully")
        login(data.user,data.token)
        setEmail('')
        setPassword('')
        setOpenSignIn(false)
        console.log(data.user)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const handleLoginSignUp = ()=>{
    setOpenSignIn(false)
    setOpenSignUp(true)
  }

  return (
    <form onSubmit={handleLogin} className=' absolute top-1/3 left-1/2 rounded-2xl  p-8 shadow-2xl w-full md:w-8/12 bg-gray-50  '>
      <div className=' w-full'>
        <label className='w-full py-2 font-bold text-xl'  >Email:</label>
        <input onChange={(e)=>setEmail(e.target.value)} value={email} className='w-full text-lg text-gray-500 p-2 font-semibold outline-none border-b border-gray-300' type="text" placeholder='Your Email'/>
      </div>
       <div className=' w-full mt-8'>
        <label className='w-full py-2 font-bold text-xl'  >Password:</label>
        <input value={password} onChange={(e)=>setPassword(e.target.value)} className='w-full text-lg text-gray-500  p-2 font-semibold outline-none border-b border-gray-300' type="password" placeholder='Your Password '/>
      </div>
      <button className='font-semibold cursor-pointer mt-8 text-xl shadow-2xl hover:bg-blue-950 bg-[#091f77] text-white  rounded hover: p-3 px-5 transition-all duration-100 delay-75 ease-in'>
        Login
      </button>
      <p className='mt-8 px-8  text-xl'>
        <span>  Don't have an account </span>
        <a onClick={handleLoginSignUp} to='/signup' className='text-[#091f77] ml-2 font-semibold cursor-pointer '>SignUp</a>
      </p>
    </form>
  )
}

export default Login
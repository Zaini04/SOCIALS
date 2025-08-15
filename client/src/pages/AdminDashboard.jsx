import React, { useEffect, useState } from 'react'
import { UseAppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { FaBlog, FaBlogger, FaPodcast, FaUser } from 'react-icons/fa'

function AdminDashboard() {

    const {backend_Url,token,user} = UseAppContext()
    const [allUsers,setTotalUsers] = useState(0)
    const [allPosts,setTotalPosts] = useState(0)
    const dashboardData= async()=>{
        try {
            const {data}= await axios.get(backend_Url + '/api/admin/totalUsers',{headers:{Authorization :`Bearer ${token}`}})
            console.log(data)
            if(data.success){
                setTotalUsers(data.totalUsers)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
            
        }
    }
    const dashboardPosts= async()=>{
        try {
            const {data}= await axios.get(backend_Url + '/api/admin/totalPosts',{headers:{Authorization :`Bearer ${token}`}})
            console.log(data)
            if(data.success){
                setTotalPosts(data.totalPosts)
            }else{
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
            
        }
    }


    useEffect(()=>{
        dashboardData()
        dashboardPosts()
    },[user])
  return (
    <div className='md:flex flex-col gap-y-3 mt-8 ml-3 hidden '>
        <h1 className='font-semibold text-xl'>Dashboard</h1>
        <div  className='flex flex-col gap-y-3'>
                <p className='font-bold text-4xl text-center ml-2'>Welcome Admin</p>
            <div className='flex gap-x-3 justify-center items-center'>
                <h4 className='font-semibold text-xl'>Total Users</h4>
                    <FaUser className='text-xl'/>
                    <p className='text-2xl'>{allUsers}</p>
            </div>
            <div className='flex gap-x-3 justify-center items-center'>
                <h4 className='font-semibold text-xl'>Total Posts</h4>
                    <FaBlogger className='text-xl'/>
                    <p className='text-2xl'>{allPosts}</p>
            </div>
        </div>
    </div>
  )
}

export default AdminDashboard
import React from 'react'
import { FaSearch } from "react-icons/fa";

function Searchbar() {
  return (
   <form  className='w-full  flex gap-x-2 items-center'>
      <input placeholder='Search for the friends' type="text" className='w-9/12 hidden md:flex border font-medium border-gray-300 text-gray-600 outline-none rounded-4xl text-lg p-3 px-4' />
      <button type='submit' className=' ml-3 text-2xl cursor-pointer text-[#080809]  hover:text-[#4b4b52] transition-all duration-300  delay-75 ease-in'><FaSearch/></button> 
   </form>
  )
}

export default Searchbar
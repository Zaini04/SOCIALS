import React from 'react'
import { Route, Routes } from 'react-router-dom'
import SignUp from '../src/pages/SignUp'
import Home from './pages/Home'
import Login from './pages/Login'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <div className=''>
      <ToastContainer
        position="top-right" // where to show
        autoClose={3000} // auto close time
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored" // or "light", "dark"
      />
      <Routes>

        <Route path='/' element={<Home/>}/>
        {/* <Route path='/signup' element={<SignUp/>}/>
        <Route path='/login' element={<Login/>}/> */}
      </Routes>
    </div>
  )
}

export default App
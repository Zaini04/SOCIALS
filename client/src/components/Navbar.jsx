import React, { use, useState } from "react";
import logo from "../assets/images/main-log.png";
import Searchbar from "./Searchbar";
import Login from "../pages/Login";
import { FaBell, FaUser } from "react-icons/fa";
import SignUp from "../pages/SignUp";
import { UseAppContext } from "../context/AppContext";

function Navbar() {
  const [openSignIn, setOpenSignIn] = useState(false);
  const [openSignUp, setOpenSignUp] = useState(false);

  const { user, logout } = UseAppContext();
  return (
    <>
      {/* Overlay background */}
      {(openSignIn || openSignUp) && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-lg z-40"
          onClick={() => setOpenSignIn(false)} // Close when clicking background
        ></div>
      )}

      <nav className="flex justify-between items-center shadow-2xl relative z-50">
        <div className="flex justify-between items-center w-11/12 mx-auto py-4">
          {/* Logo + Name */}
          <div className="flex items-center gap-x-2">
            <img
              className="w-16 h-16 md:w-20 md:h-20 rounded-[50%] hover:blur-[1px] transition-all duration-500 delay-75 ease-in"
              src={logo}
              alt=""
            />
            <h2 className="font-semibold hidden md:flex text-xl text-[#080809] cursor-pointer transition-all duration-300 delay-75 ease-in hover:text-[#4b4b52]">
              Social App
            </h2>
          </div>

          {/* Search Bar */}
          <div className="flex w-6/12">
            <Searchbar />
          </div>

          {/* Right Side */}
          <div className="flex items-center ml-2 gap-x-4 text-[#080809]">
            <FaBell className="text-2xl  cursor-pointer hover:text-[#4b4b52] transition-all duration-300 delay-75 ease-in" />
            {!user ? (
              <p
                onClick={() => setOpenSignIn((prev) => !prev)}
                className="text-xl w-24 hover:text-[#4b4b52] transition-all duration-300 delay-75 ease-in font-semibold cursor-pointer"
              >
                Sign In
              </p>
            ) : (
              <button
                onClick={logout}
                className="cursor-pointer w-32 text-xl font-semibold hover:text-[#4b4b52] transition-all duration-300 delay-75 ease-in  "
              >
                log out
              </button>
            )}
            {/* Login Form */}
            <div
              className={`fixed ${
                openSignIn ? "top-1/3 -left-30 md:left-1/6" : "-top-full"
              } transition-all duration-700 delay-100 ease-in w-10/12 md:w-5/12 z-50 bg-white`}
            >
              <p
                onClick={() => setOpenSignIn((prev) => !prev)}
                className={`fixed  top-40 text-6xl cursor-pointer ${
                  openSignIn ? "right-40" : "-right-40"
                } transition-all duration-700 delay-100 ease-in`}
              >
                &times;
              </p>

              <Login
                setOpenSignUp={setOpenSignUp}
                setOpenSignIn={setOpenSignIn}
              />
            </div>

            {/* SignUp form */}

            <div
              className={`fixed ${
                openSignUp ? "top-1/8 -left-30 md:left-1/6" : "-top-full"
              } transition-all duration-700 delay-100 ease-in w-10/12 md:w-5/12 z-50`}
            >
              <p
                onClick={() => setOpenSignUp((prev) => !prev)}
                className={`fixed top-20 md:top-40 text-6xl cursor-pointer ${
                  openSignUp ? "right-10 md:right-40" : " -right-40"
                } transition-all duration-700 delay-100 ease-in z-50`}
              >
                &times;
              </p>

              <SignUp
                setOpenSignUp={setOpenSignUp}
                setOpenSignIn={setOpenSignIn}
              />
            </div>
            <p className="font-bold text-xl capitalize">{user && user.name}</p>
            {
              user?.profilePicture ? 
            <img
              className="w-16 h-16 rounded-full cursor-pointer"
              src={`http://localhost:12000/${user.profilePicture }`}
              alt=""
            /> : <FaUser/>
            }
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;

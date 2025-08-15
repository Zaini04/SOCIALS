import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import UserSidebar from "../components/UserSidebar";
import AllPosts from "../components/AllPosts";
import { UseAppContext } from "../context/AppContext";
import userlogo from "../assets/images/user.jpeg";
import AdminDashboard from "./AdminDashboard";
function Home() {
  const { user } = UseAppContext();

  return (
    <div className="h-screen overflow-y-hidden ">
      <Navbar />
      {user ? (
        <div className="flex h-[calc(100vh-100px)]"  >
          <UserSidebar />
          <AllPosts />
          
            {
             user.role === 'admin' && <AdminDashboard/>
            }

        </div>
      ) : (
        <div className="w-full flex flex-col gap-y-5 justify-center items-center  h-[70vh]">
          <h2 className="font-bold text-5xl">Welcome to the Social App</h2>{" "}
          <img src={userlogo} alt="" />
          <p className="text-xl ">Kindly <span className="font-bold text-2xl"> SignIn </span> to see the latest posts</p>
        </div>
      )}
    </div>
  );
}

export default Home;

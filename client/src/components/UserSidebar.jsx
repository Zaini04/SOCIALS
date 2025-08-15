import React from "react";
import { UseAppContext } from "../context/AppContext";
import { FaUser } from "react-icons/fa";

function UserSidebar() {
  const { user } = UseAppContext();
  return (
    <div className="hidden md:flex flex-col gap-y-7 border-r-4 my-3 w-2/12 border-gray-300 h-screen  " >
      <div className="flex justify-start mx-auto items-center gap-x-2 mt-4">
        {user?.profilePicture ? (
          <img
            className="w-16 h-16 rounded-full cursor-pointer"
            src={`http://localhost:12000/${user.profilePicture}`}
            alt=""
          />
        ) : (
          <FaUser />
        )}{" "}
                <p className="font-bold text-xl capitalize">{user && user.name}</p>

      </div>
      {/* <div className="flex justify-center items-center">
        <Link className=" text-xl shadow-2xl hover:bg-gray-100 font-semibold border p-3 rounded-full">Create Post</Link>
      </div> */}

      
    </div>
  );
}

export default UserSidebar;

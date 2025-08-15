import React, { useEffect, useRef, useState } from "react";
import { UseAppContext } from "../context/AppContext";
import axios from "axios";
import { FaFileImage, FaFileUpload, FaUpload } from "react-icons/fa";
import { toast } from "react-toastify";
import userlogo from "../assets/images/user.jpeg";

function CreatePosts({setOpenCreatePost,fetchAllPosts}) {
  const { user, token, backend_Url } = UseAppContext();
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);

    const contentRef = useRef(null)
  const createPosts = async (e) => {
          e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("content", content);
      formData.append("postImage", image);
      const { data } = await axios.post(
        backend_Url + "/api/users/upload-posts",
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log(data)
      if(data.success){
        toast.success("Post Created Successfully")
        setContent('')
        fetchAllPosts()
        contentRef.current.value = ''
        setOpenCreatePost(false)
        
      }else{
        toast.error(data.message)
      }
    } catch (error) {
        toast.error(error.message)
    }
  };

  return (
    <div className="flex  flex-col absolute top-1/3 left-1/4 rounded-2xl py-4   shadow-2xl w-full bg-gray-50">
      <form onSubmit={createPosts} className="">
        <h2 className="text-center font-semibold text-xl w-full p-5  border-b">
          Create Post
        </h2>
        <div className="flex items-center gap-x-2 p-5">
          <img
            src={user.profilePicture ? `http://localhost:12000/${user.profilePicture}` : userlogo}
            className="w-16 h-16 rounded-full cursor-pointer"
            alt=""
          />
          <p className="text-xl font-semibold">{user?.name}</p>
        </div>
        <div className="px-5 mb-4">
          <textarea ref={contentRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="text-xl outline-none border-none w-full  p-4"
            placeholder="What's in your mind ?"
          />
        </div>
        <div className="flex  justify-center mb-6">
          <input
            id="upload"
            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="hidden"
          />
          <label
            htmlFor="upload"
            className="text-3xl cursor-pointer text-yellow-700"
          >
            {" "}
            <FaFileImage />
          </label>
        </div>
        <div className="flex w-full justify-end items-end ">
          <button
            type="submit"
            className="font-semibold cursor-pointer mr-3 text-xl shadow-2xl hover:bg-blue-950 bg-[#091f77] text-white   rounded hover: p-3 px-5 transition-all duration-100 delay-75 ease-in"
          >
            Post
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePosts;

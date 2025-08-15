import React, { useEffect, useState } from "react";
import { UseAppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import CreatePosts from "../pages/CreatePosts";
import userlogo from "../assets/images/user.jpeg";
import like from "../assets/images/like.jpeg";
import { FaComment } from "react-icons/fa";
function AllPosts() {
  const { user, token, backend_Url } = UseAppContext();
  const [allPosts, setAlPosts] = useState(null);
  const [openCreatePost, setOpenCreatePost] = useState(false);
  const [currentCommentBox, setCurrentCommentBox] = useState(null);
  const [comment, setComment] = useState("");
  const [allComments, setAllComments] = useState(null);
  const fetchAllPosts = async () => {
    try {
      const { data } = await axios.get(backend_Url + "/api/users/show-posts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log(data);
      if (data.success) {
        setAlPosts(data.data.reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const likePost = async (postId) => {
    try {
      const { data } = await axios.post(
        backend_Url + `/api/users/${postId}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log(data);
      if (data.success) {
        toast.success(data.message);
        fetchAllPosts();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const commentPost = async (e, postId) => {
    try {
      e.preventDefault();
      if (comment === "") {
        return toast.error("Please write something to comment");
      }
      const { data } = await axios.post(
        backend_Url + `/api/users/${postId}/comment`,
        { comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log(data);
      if (data.success) {
        toast.success(data.message);
        fetchAllPosts();
        fetchAllComments(postId)
        setComment("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const fetchAllComments = async (postId) => {
    setAllComments([])
    try {
      const { data } = await axios.get(
        backend_Url + `/api/users/${postId}/comments`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log(data.comments);
      if (data.success) {
        setAllComments(data.comments);
      } 
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) {
      fetchAllPosts();
      // fetchAllComments()
    }
  }, [user]);
  // console.log("allposts", allPosts);
  // console.log("comentId", currentCommentBox);
  return (
    <div className="flex flex-col gap-y-4 mt-8 items-center  w-full md:w-7/12 h-full overflow-y-scroll pb-10">
      {(openCreatePost || currentCommentBox) && (
        <div
          className="fixed inset-0 bg-gray-300/50 backdrop-blur-lg z-30"
          onClick={() => setOpenCreatePost(false)} // Close when clicking background
        ></div>
      )}

      <div className="shadow-2xl flex gap-x-2 w-10/12 p-4 rounded-2xl">
        <img
          src={
            user.profilePicture
              ? `http://localhost:12000/${user.profilePicture}`
              : userlogo
          }
          className="rounded-[50%] w-16 h-16"
          alt=""
        />
        <button
          onClick={() => setOpenCreatePost(true)}
          type="text"
          className="outline-none text-center cursor-pointer text-sm md:text-xl text-gray-600 w-10/12 px-3 bg-gray-200 rounded-full
            "
        >
          What's on your mind?
        </button>
      </div>

      {openCreatePost && (
        <div
          className={`fixed ${
            openCreatePost ? "top-1/3 -left-10 md:left-1/6" : "-top-full"
          } transition-all duration-700 delay-100 ease-in w-10/12 md:w-5/12 z-50`}
        >
          <CreatePosts setOpenCreatePost={setOpenCreatePost} fetchAllPosts={fetchAllPosts} />
          <p
            onClick={() => setOpenCreatePost((prev) => !prev)}
            className={`fixed  top-40 text-6xl cursor-pointer ${
              openCreatePost ? "right-40" : "-right-40"
            } transition-all duration-700 delay-100 ease-in`}
          >
            &times;
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 gap-y-5 mb-4 justify-center items-center w-10/12  ">
        {allPosts?.map((post, index) => {
          const date = post.createdAt;

          const newDate = new Date(date);
          const createdAt = newDate.toLocaleString("en-US", {
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
          });
          return (
            <div className="shadow-2xl py-4  rounded-2xl " key={index}>
              <div className="flex gap-x-2 px-4">
                <img
                  className="w-16 h-16 rounded-[50%]"
                  src={
                    post.author.profilePicture
                      ? `http://localhost:12000/${post.author.profilePicture}`
                      : userlogo
                  }
                  alt=""
                />
                <div className="flex flex-col gap-y-1">
                  <p className="text-xl capitalize font-semibold">
                    {post.author.name}
                  </p>
                  <p className="text-gray-600">{createdAt}</p>
                </div>
              </div>
              <p className=" text-lg ml-4 mb-4 mt-4">{post.content}</p>

              {post.postImage && (
                <img
                  className="w-full  h-full object-cover border-none"
                  src={`http://localhost:12000${post.postImage}`}
                  alt=""
                />
              )}
              <div className="border-t w-11/12 mx-auto border-gray-400 mt-6">
                <div className=" mt-3 flex justify-between w-10/12 mx-auto ">
                  <button
                    onClick={() => likePost(post._id)}
                    className="w-3/12  shadow-2xl rounded-2xl p-3 flex justify-center cursor-pointer gap-x-3 items-center "
                  >
                    <img src={like} className="w-7 h-7" alt="" />
                    {post.likes.length}
                  </button>
                  <button onClick={()=>{
                      setCurrentCommentBox(post._id)
                      fetchAllComments(post._id)
                  }} className="w-3/12  shadow-2xl rounded-2xl p-3 flex justify-center cursor-pointer gap-x-3 items-center ">
                    {/* <img src={like} className="w-7 h-7" alt="" /> */}
                    <FaComment
                      
                      className="text-[#065FD5] text-3xl"
                    />
                    {post.comments.length}
                  </button>
                  {/* {console.log("postid", post._id)} */}
                  {currentCommentBox === post._id && (
                    // <div className="grid grid-cols-1 gap-y-3">
                    // {

                    // post.comments.map((ecomment,index)=>{
                    //     console.log(ecomment)

                    <div
                      className="w-5/12 shadow-2xl p-3 bg-white absolute rounded-xl top-1/3 z-50 left-1/3"
                      key={index}
                    >
                      <div className="flex flex-col gap-y-3">
                        <form
                          className="flex gap-x-2"
                          onSubmit={(e) => commentPost(e, post._id)}
                        >
                          <input
                            type="text"
                            value={comment}
                            required
                            placeholder="Write a comment here  "
                            className="w-full  p-2 bg-gray-300   outline-blue-200 rounded-lg text-lg"
                            onChange={(e) => setComment(e.target.value)}
                          />
                          <button
                            className="font-semibold p-2 rounded-lg text-lg cursor-pointer text-white  bg-gray-700"
                            type="submit"
                          >
                            Comment
                          </button>
                        </form>
                       
                      </div>
                      <p
                        onClick={() => setCurrentCommentBox(null)}
                        className="text-4xl cursor-pointer absolute right-0 -top-12 "
                      >
                        &times;
                      </p>
                      <div className="h-[40vh] overflow-y-scroll">
                        
                        {allComments.length > 0 ? allComments?.map((icomment, index) => (
                          <div key={index}>
                            
                            <div className="flex items-center gap-x-2.5 mb-2 mt-2">
                            <img className="w-8 h-8 rounded-[50%]" src={
           icomment.user.profilePicture
              ? `http://localhost:12000/${icomment.user.profilePicture}`
              : userlogo
          } alt=""  />
          <p className="font-semibold text-xl">{icomment.user.name}</p>
                           
                            </div>
                             <p className="bg-gray-300 text-lg border border-gray-200 rounded px-3">{icomment?.text}</p>
                          </div>
                        ))
                        :
                        <p className="text-center mt-4 text-gray-500">No comments yet</p>
                      }
                        
                      </div>
                    </div>
                    // )})
                    //     }
                    // </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default AllPosts;

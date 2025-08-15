import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { UseAppContext } from "../context/AppContext";
function SignUp({ setOpenSignUp, setOpenSignIn }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [profilePicture, setProfilePicture] = useState(null);
  const fileref = useRef(null)
  const { backend_Url } = UseAppContext();
  const handleLogin = async (e) => {
    try {
      e.preventDefault();

      if (!name || !email || !password || !profilePicture) {
        return toast.error("Pleas fill all the required fields");
      }

      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("profilePicture", profilePicture);

      const { data } = await axios.post(
        backend_Url + "/api/users/register",
        formData
      );

      console.log("newUser", data);
      if (data.success) {
        toast.success("User register Successfully");

        setName('')
        setEmail('')
        setPassword('')
        // setProfilePicture(null)
        // fileref.current.value=''
      } else {
        toast.error( data.message);
      }
    } catch (error) {
      toast.error(`Api Error : ${error.message}`);
    }
  };

  const handleSignInUp = () => {
    setOpenSignIn(true);
    setOpenSignUp(false);
  };
  return (
    <form
      onSubmit={handleLogin}
      className=" absolute  md:top-1/3 left-1/2  p-8 shadow-2xl w-full   md:w-10/12 bg-gray-50 rounded-2xl "
    >
      <div className=" w-full">
        <label className="w-full py-2 font-bold text-xl">Name:</label>
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          className="w-full text-lg text-gray-500 p-2 font-semibold outline-none border-b border-gray-300"
          type="text"
          placeholder="Your Email"
        />
      </div>
      <div className=" w-full mt-8">
        <label className="w-full py-2 font-bold text-xl">Email:</label>
        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          className="w-full text-lg text-gray-500 p-2 font-semibold outline-none border-b border-gray-300"
          type="text"
          placeholder="Your Email"
        />
      </div>
      <div className=" w-full mt-8">
        <label className="w-full py-2 font-bold text-xl">Password:</label>
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full text-lg text-gray-500  p-2 font-semibold outline-none border-b border-gray-300"
          type="password"
          placeholder="Your Password "
        />
      </div>
      <div className=" w-full mt-8">
        <label className="w-full py-2 font-bold text-xl">ProfilePicture:</label>
        <input ref={fileref}
          onChange={(e) => setProfilePicture(e.target.files[0])}
          type="file"
          className="w-full font-semibold text-lg text-gray-600 mt-4 cursor-pointer"
        />
      </div>
      <button className="font-semibold cursor-pointer text-white mt-8 text-xl shadow-2xl  hover:bg-blue-950 bg-[#091f77]  rounded hover: p-3 px-5 transition-all duration-100 delay-75 ease-in">
        Register
      </button>
      <p className="mt-8 px-8  text-xl">
        <span className=""> Already have an account </span>
        <a
          onClick={handleSignInUp}
          to="/login"
          className="text-[#091f77] ml-2 font-semibold cursor-pointer "
        >
          Login
        </a>
      </p>
    </form>
  );
}

export default SignUp;

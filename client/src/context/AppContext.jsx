import { useContext, useEffect, useState } from "react";
import { createContext } from "react";
import { toast } from "react-toastify";


const AppContext = createContext()

export const AppProvider= ({children})=>{
    const [user,setUser]= useState(null)
    const [token,setToken] = useState('')
    const backend_Url = import.meta.env.VITE_BACKENDR_URL

    const login = (userData,token)=>{
        localStorage.setItem('user',JSON.stringify(userData))
        localStorage.setItem('token',token)
        setUser(userData)
        setToken(token)
    }
    const logout = ()=>{
        localStorage.removeItem('user')
        localStorage.removeItem('token')  
        setUser(null)
        setToken('')

        toast.error("Logout successfully")
    }
    useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
  }, []);

    const value = {backend_Url,user,setUser,login,logout,token}

    return <AppContext.Provider value={value} >
        {children}
    </AppContext.Provider>
}

export const UseAppContext = ()=>useContext(AppContext)
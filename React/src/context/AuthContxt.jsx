import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";



const authcontxt=createContext();
export const useauth=()=>useContext(authcontxt)
export const AuthProvider=({children})=>{
    const [user,setUser]=useState(null);
   
    
    useEffect(()=>{
         const val=localStorage.getItem("USER");
        console.log(val)
if(val){
        setUser(JSON.parse(val))
    }
    },[])

    
    
    
    const logout=()=>{
        setUser(null);
        localStorage.removeItem("USER")
        
    }
    return (<authcontxt.Provider value={{user,setUser,logout}}>
        {children}
    </authcontxt.Provider>)
    
}


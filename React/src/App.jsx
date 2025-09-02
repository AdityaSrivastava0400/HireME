import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate } from "react-router-dom";
import { useauth } from "./context/AuthContxt.jsx";
import Login from "./pages/Login.jsx";
import Navbar from "./Component/Navbar"; // make sure this exists or comment it
import Signup from "./pages/Signup.jsx"
import Home from './pages/Home.jsx'
import { useEffect } from "react";
import AddJob from "./Component/AddJob.jsx";
import Viewjob from "./Component/ViewJob.jsx";
export default function App() {
  

  const { user } = useauth();
  const navigate=useNavigate(null)
useEffect(()=>{
        if(user==null){
            navigate("/login")
        }
    },[user])
  return (
    
    <>
     
      
        <Navbar />
        <Routes>
          <Route path="/" element={user?<Home/>:<Navigate to="/login"/>}/>
          <Route path="/addjob" element={user?<AddJob />:<Navigate to="/login"/>} />
          <Route path="/viewjobs" element={user?<Viewjob/>:<Navigate to="/login"/>}/>
          <Route path="/signup" element={<Signup/>}/>
           <Route path="/login" element={<Login/>}/>
        </Routes>
      
    </>
  );
}

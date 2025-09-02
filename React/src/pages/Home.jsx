import { use, useEffect, useState } from "react";
import { useauth } from "../context/AuthContxt";
import '../css/home.css'
import { FaSuitcase, FaMapMarkerAlt, FaClock } from "react-icons/fa"; // use react-icons
//import Adjob from "../Component/AddJob";
import Viewjob from "../Component/ViewJob";
import AddJob from "../Component/AddJob";

export default function Home(){
    const {user}=useauth();
    return (<>
    {/* {user.recruiter?
    <AddJob/>:<Viewjob/>} */}
    <Viewjob/>
    </>)
    
}
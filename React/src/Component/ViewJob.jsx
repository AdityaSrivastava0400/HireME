
import { use, useEffect, useState } from "react";
import { useauth } from "../context/AuthContxt";
import '../css/ViewJob.css'
import { FaSuitcase, FaMapMarkerAlt, FaClock } from "react-icons/fa"; // use react-icons

export default function Viewjob(){
    const {user}=useauth();
    console.log(user)
    const [val,setval]=useState(0);
    const [jobs,setjobs]=useState([]);
    const fetchjob=async()=>{
  try{
        const res=await fetch("http://localhost:8080/post",{
      method:"GET",
      headers:{
        "Content-Type": "application/json",
      },}
      
    )
    if(!res.ok){
      throw new Error("Failed in Fetch")

    }
    else{
      const val=await res.json();
      setjobs(val);
console.log(val);
    }
   }catch(err){
console.log(err)
   }
      }
    useEffect(()=>{
      fetchjob();
    },[])
    
    // const jobs=[{ profile:"developer",desc:"Need a proficent developer",exp:"2", techs:["MongoDB","SpringBoot"]},
    //             { profile:"Trainee",desc:"Need a dev",exp:"0", techs:["MERN","MVC"]},
    //             {profile:"Trainee",desc:"Need a dev",exp:"0", techs:["MERN","MVC"]}]
    const getjob= async(val)=>{
      console.log(val)
      if(val==""){
        console.log("blank")
        fetchjob();
        
      }
      else{
         try{
        const res= await fetch(`http://localhost:8080/posts/${val}`)
// console.log(res)
 if(res.ok){
  const value=await res.json();
  console.log(value)
  setjobs(value)
 } 
 else{
  console.log("Something error while fething")
 }
}
catch(e){
  console.log("Erroe"+e);
}

}
     
    }
    return (<>
    <input type="text" className="search" placeholder="Search" onKeyDown={(e)=>{
      if(e.key=="Enter"){
        getjob(e.target.value);
      }

    }}/>
        <div className="container">
 {


jobs.map((job, idx) => (
  <div className="card" >
    <div className="card-header">
      <div>
        <h3>{job.profile}</h3>
        <p className="company-name">XYZ Pvt. Ltd.</p>
      </div>
    </div>

    <div className="card-info">
      <p><FaSuitcase /> {job.exp} yrs</p>
      <p><FaMapMarkerAlt /> Mumbai</p>
    </div>

    <div className="card-desc">
      <p>{job.desc}</p>
    </div>

    <div className="card-tags">
      {job.techs.map((tech, i) => (
        <span key={i} className="tag">{tech}</span>
      ))}
    </div>

    <div className="card-footer">
      <p>{val} weeks ago</p>
      <button className="save-btn">🔖 Save</button>
    </div>
  </div>
))


 }

        </div>
       

      
        </>)
}
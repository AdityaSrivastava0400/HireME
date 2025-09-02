// src/pages/AddJob.jsx

import { useState } from "react";

export default function AddJob() {
const [title,setTitle]=useState("");
const[exp,SetExp]=useState("");
const[desc,setDesc]=useState("");
const[tech,setTech]=useState("");
    const submit=async (e)=>{
      e.preventDefault();
      console.log("hit")
        const techarr=tech.split(',').map(t=>t.trim())
        const post={
            profile:title,
            desc:desc,
            exp:exp,
            techs:techarr
        }
        
        const get=await fetch("http://localhost:8080/posts",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(post)
        })
        if(get.ok){
          alert("Job Added")
        }
        else{
          alert("Error")
        }

    }
  return (
    <div className="add-job">
      <h2>Add a New Job</h2>
      <form onSubmit={submit}>
        <div>
          <label>Job Title:</label>
          <input type="text" placeholder="Enter job title" onChange={(e)=>setTitle(e.target.value)} />
        </div>
        <div>
          <label>Description:</label>
          <textarea placeholder="Enter job description" />
        </div>
        <div>
          <label>Experience (years):</label>
          <input type="number" min="0" placeholder="e.g. 2" />
        </div>
        <div>
          <label>Technologies:</label>
          <input type="text" placeholder="Enter tech with comma separated" />
        </div>
        <button type="submit" > Add Job</button>
      </form>
    </div>
  );
}

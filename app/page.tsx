"use client"
import axios from "axios";
import Image from "next/image";
import { useState } from "react";
import route from "/Users/kpvarma/Documents/nextjsmongodb/mongodbnext/app/api/users/route.tsx";
export default function Home() {
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const handleSubmit=async(e)=>{
    e.preventDefault()
    try{
      const response=await axios.post(route,{name,email});

    }catch(err){
      console.log(err);
    }
  }
  return (
    <div className="max-w-lg mx-auto">
      <h2 className="text-2xl font-bold mb-4">Create User</h2>
      <form  className ="space-y-4" action="">
        <div>
          <label className="font-medium text-sm block"  htmlFor="">Name</label>
          <input  type="text" onChange={(e)=>setName(e.target.value)} placeholder="Enter Name" />
        </div>
         <div>
          <label htmlFor="">Email</label>
          <input type="text" onChange={(e)=>setEmail(e.target.value)} placeholder="Enter Email" />
        </div>
         <button>Submit</button>
      </form>
    </div>
  )
}

import React, { useState } from "react";
import {X} from 'lucide-react'


const App = () => {
  const [title, setTitle] = useState('')
   const [detail, setDetail] = useState('')
   const [task, setTask] = useState([])
  const submitHandeler=(e)=>{
 e.preventDefault()
   const copytask=[...task]
   copytask.push({title,detail})
   setTask(copytask)
    setTitle('')
    setDetail('')
  }
  const deleteNote=(idx)=>{
         const copytask=[...task]
         copytask.splice(idx,1)
         setTask(copytask)
  }
  return (
    <div className="h-screen lg:flex bg-black text-amber-50 ">
      <form  onSubmit={(e)=>{
        submitHandeler(e)
      }}
      className="flex  p-10 lg:w-1/2 items-start gap-4  flex-col">
      <h1 className="text-white text-3xl font-bold">Add Notes</h1>

         <input className="p-4 border-2 w-full rounded  " value={title} onChange={(e)=>{
            setTitle(e.target.value)
         }} type="text" placeholder="Enter the heading" />
        <textarea className="p-4 border-2 rounded w-full " value={detail} onChange={(e)=>{
          setDetail(e.target.value)
        }}  type="text" placeholder="Enter the input" ></textarea >

  <button className="bg-white w-full  px-3 py-3 text-black rounded">Add notes</button>
 
     <img className='h-80'src="https://img.freepik.com/free-vector/yellow-note-paper-with-red-pin_1284-42430.jpg?semt=ais_hybrid&w=740&q=80" alt="" />
      </form >
      <div className=" p-12 lg:border-l-3 lg:w-1/2">
      <h1 className="text-white text-4xl">Your Notes</h1>
     <div className="flex flex-wrap gap-4 mt-5 h-full items-start justify-start">
      {task.map(function(e,idx){
         return  <div key={idx} className="  items-start relative h-60 w-45 rounded-3xl py-9 px-10 text-black bg-cover bg-[url('https://img.freepik.com/free-vector/yellow-note-paper-with-red-pin_1284-42430.jpg?semt=ais_hybrid&w=740&q=80')]">
          <h2 onClick={()=>{
            deleteNote(idx)
          }}
          className="absolute right-1 top-2 bg-red-900 rounded-full"><X /></h2>
          <h3 className="leading-tight text-2xl font-bold">{e.title}</h3>
          <p className="mt-2 leading-tight text-1xl text-gray-500 overflow-clip">{e.detail}</p>
         </div>
      })}
       {/*  
      <div className="h-60 w-45 rounded-3xl bg-amber-100"></div> */}
     </div>
   </div>
    </div>
  );
};

export default App;

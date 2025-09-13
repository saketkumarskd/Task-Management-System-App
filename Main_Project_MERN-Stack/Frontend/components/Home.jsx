import React, { useEffect, useState } from 'react'
import axios from 'axios';

function Home() {
  const [task, setTask] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [newTask,setNewTask] = useState("")

  useEffect(() => {
    const fetchtask = async () => {
      try {
        setLoading(true)
        const response = await axios.get("http://localhost:4002/task/fetch", {
          withCredentials: true,
          headers:{
            "Content-Type": "application/json",
          },
        });
        console.log(response.data.task)
        setTask(response.data.task)
        setError(null)
      } catch (error) {
        setError("Failed to fetch task")
      } finally {
        setLoading(false)
      }
    };
    fetchtask();
  }, [])

  const taskCreate =async ()=>{
    if(!newTask)return;
    try {
      const response=await axios.post("http://localhost:4002/task/create",{
        text:newTask,
        completed:false
      },{
        withCredentials:true
      })
      setTask(...task,[response.data]);
      setNewTask("");
    } catch (error) {
      setError("Failed to Create task");
    }
  };

  const taskStatus =async (id) => {
    const task=task.find((t)=>t._id==id)
    try {
      const response=await axios.post(`http://localhost:4002/task/update/$(id)`,{
        ...todo,
        completed:!task.completed
      },{
        withCredentials:true
      });
      setTask(task.map((t._id==id?response.data:t)))
    } catch (error) {
      setError("Failed to find task status");
    }
  }
  const taskDelete =async (id) => {
    try {
      await axios.delete(`http://localhost:4002/task/delete/$(id)`,{withCredentials:true})
      setTask(task.filter((t)=>t._id==id))
    } catch (error) {
      setError("Failed to Delete task")
    }
  };
  return (
    <div className='bg-amber-100 max-w-lg lg:max-w-xl rounded-lg shadow-lg mx-8 sm:mx-auto p-6'>
      <h1 className='text-2xl font-semibold text-center'>Task Management System</h1>
      <div className='flex mb-4'>
        <input type="text" placeholder='Add a new task' className='flex-grow p-2 border rounded-l-md focus:outline-none'/>
        <button className='bg-blue-600 border rounded-r-md text-white px-4 py-2 hover:bg-amber-500 duration-300'>Add</button>
      </div>
      <ul className='space-y-2'>
        {task.map((task,index)=>(<li className='flex items-center justify-between p-3 bg-amber-100-100 rounded-md'>
          <div className='flex items-center'>
            <input type="checkbox" className='m-2'/>
            <span className='text-gray-500'>{task.text}</span>
          </div>
          <button className='text-red-500 hover:text-red-800 duration-300'>Delete</button>
        </li>))}
      </ul>

      <p className='mt-4 text-center text-sm text-gray-700'>0 Task Remaining</p>
      <button className='mt-6 px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-800 duration-500 mx-auto block'>Logout</button>
    </div>
  )
}

export default Home

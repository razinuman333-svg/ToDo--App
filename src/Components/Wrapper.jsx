import React, { useState } from 'react'
import Form from './Form'
import Todolist from './Todolist'

function Wrapper() {
  
    const [editid,setEditid]=useState(null)
  const [edittext,setEdittext]=useState('')
  const [todo,settodo]=useState([])
  const editTodo=(id)=>{
    const UpdatedList=todo.map((obj)=>
      obj.id === id ?{...obj,Name:edittext} : obj
    )
    settodo(UpdatedList)
    setEditid(null)
  }
   const deletetodo=(id)=>{
    const updatedList=todo.filter((obj)=>
      obj.id !== id
    )
    settodo(updatedList)
  }
  return (
    
    <div className="Wrapper">
      
      <Form todo={todo} settodo={settodo}/>
       <Todolist mytodo={todo} deletetodo= {deletetodo} editid={editid} setEditid={setEditid} setEdittext={setEdittext} edittext={edittext} editTodo={editTodo}/>
    </div>
  )
}

export default Wrapper

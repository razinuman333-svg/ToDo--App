import React, { useState } from 'react'
import { IoTrash } from 'react-icons/io5'
import swal from 'sweetalert2'
import { FaEdit } from 'react-icons/fa';

function Todolist(props) {

  return (
    <div >
   <ul className='UlContainer' >
    {props.mytodo.map((obj,index)=>(
      <li className='TodoItem'

  
   key={index}>
        {props.editid === obj.id ? ( <input className='TodoInput'
        value={props.edittext} onChange={(e)=> props.setEdittext(e.target.value)}
        onBlur={()=> props.editTodo(obj.id)}
        />):(
           <span className='TodoText'>{obj.Name}</span>
        )}
       
     <div className='EditDeleteBtns'>
      <button onClick={()=>{
       swal.fire({
        title:'Delete task?',
        text:'Are You Sure You Want To Delete This Task?',
        showCancelButton:true,
        confirmButtonText:'Delete',
        cancelButtonText:'Cancel',
        confirmButtonColor:'#e74c3c',
        cancelButtonColor:'#6c757d',
        icon:'warning'

       }).then((result)=>{
        if(result.isConfirmed){
          props.deletetodo(obj.id)
        }
       })
      }} ><IoTrash/></button>
      <button onClick={()=>{
        props.setEditid(obj.id)
       props.setEdittext(obj.Name)
      }} >  <FaEdit /></button> </div>      </li>
    ))}
   </ul>
    </div>
  )
}

export default Todolist

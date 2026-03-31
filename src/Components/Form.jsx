import React, { useState } from 'react'
function Form({todo,settodo}) {
  const [input,setinput]=useState('')
  return (
    <div className='TodoForm'>
        <input className='TodoInput' onChange={(e)=>{
          setinput(e.target.value)

        }} value={input} type='text' placeholder='set your task' />
        <button onClick={()=>{
          if(input.trim() !== ""){
          settodo([...todo,{Name:input,id:Date.now() }])
          setinput('')}else{
            alert("please enter the task!")
          }
          
        }} className='Addbutton'>Submit</button>     
      
    </div>
  )
}

export default Form

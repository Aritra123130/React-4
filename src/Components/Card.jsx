import React, { useState } from 'react'

const Card = (props) => {
  
  
  return (
    <div className='h-[300px] w-[200px] bg-white rounded-3xl '>
      <img className='h-[160px] w-[200px] object-cover overflow-hidden rounded-3xl'   src={props.url} alt="" />
    
    
     <div className='flex flex-col items-center justify-center'>
     
       <h1 className='text-black'><b>{props.user}</b></h1>
       <h2 className='text-red-500'>{props.email}</h2>
     <p className='text-blue-600 mt-3.5 text-xs'><b>{props.caption}</b></p>
     
     </div>

   <div className='flex  items-center justify-center'>
      <button onClick={()=>{
        props.deleteHandler(props.indx);
      }}className="bg-red-600 px-4 py-2 mt-1 text-white rounded-lg">Remove</button>
   </div>
  
    
    </div>
  )
}

export default Card

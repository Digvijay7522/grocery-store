import productSlice from '@/features/productSlice'
import React, { useState } from 'react'
import { useDispatch } from 'react-redux'

function DeleteProduct(props) {
  const [id, setId]=useState('')

 
const dispatch=useDispatch()
  function onchangehandler(e){
    setId(e.target.value)
  }

  function onclickhandler(e){
   
    dispatch(productSlice.actions.deleteProduct(id))

   setId('')
  }

  return (
    <>
   <div className='flex justify-center border border-red-600 '>
     <div className='mb-8 mt-8  p-17 bg-emerald-100 shadow-2xl rounded-sm' >
      {/* <label className='block'>Id</label> */}
      <input type='text' value={id} onChange={onchangehandler} className='border-1 border-gray-400 rounded-md p-2 ' placeholder='Enter Id'/>
      <button onClick={onclickhandler} className='ml-2 rounded-md cursor-pointer hover:bg-gray-400 p-2'>DELETE</button>
    </div>
   </div>
    </>
  )
}

export default DeleteProduct

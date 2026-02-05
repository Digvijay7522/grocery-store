import React, { useState } from 'react'

  import { Button } from "@/components/ui/button"
import { Field } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { NavLink, useNavigate } from 'react-router-dom'




function Header(props) {
    const [input, setInput]=useState('')

    
    const navigate=useNavigate()

    function onchangehandler(e){
        setInput(e.target.value)
    }

    function onclickhandler(e){
 if (input.trim()) {
            // URL mein data bhej rahe hain: ?query=mera_text
            navigate(`/search?query=${input}`); 
        }
    }
  return (

    <>
    
<div className='bg-[color-mix(in_srgb,var(--color-blue-500),white)] grid grid-cols-1 md:grid-cols-2 min-h-[40vh] py-25 px-6 gap-10'>
    
   
    <div className='flex flex-col items-center justify-center w-full'>
       
        <div className='w-full max-w-md'>
            <Field orientation="horizontal" className="flex gap-2">
                <Input type="search"  value={input} onChange={onchangehandler} placeholder="Search..." className="bg-white" />
                <Button onClick={onclickhandler} className='cursor-pointer hover:bg-blue-700 transition-colors'>Search</Button>
            </Field>
        </div>

      
        <div className='flex flex-wrap justify-center mt-12 gap-4 '>
            <NavLink to='/add'><Button className='cursor-pointer hover:bg-blue-600 transition-colors p-3'>ADD</Button></NavLink>
            <NavLink to='/delete'><Button className='cursor-pointer hover:bg-blue-600 transition-colors p-3'>DELETE</Button></NavLink>
           <NavLink to='/update'> <Button className='cursor-pointer hover:bg-blue-600 transition-colors p-3'>UPDATE</Button></NavLink>
            <NavLink to='/getallproduct'><Button className='cursor-pointer hover:bg-blue-600 transition-colors p-3 whitespace-nowrap'>GET ALL PRODUCT</Button></NavLink>
        </div>
    </div>

    
    <div className='flex flex-col items-center justify-center text-center'>
        <h1 className='text-3xl md:text-5xl font-extrabold tracking-tighter text-blue-900'>
            Manage Your Store
        </h1>
        <p className='mt-4 text-slate-700 max-w-sm'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Molestias perspiciatis eligendi aliquid, nostrum exercitationem harum.
        </p>
    </div>

</div>
    </>
  )
}

export default Header

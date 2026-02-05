import React, { useState } from 'react'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useSelector } from 'react-redux'
import { useLocation } from 'react-router-dom'

function Search(props) {

  const list=useSelector((state)=>{
    return state.product
  })

  const location=useLocation()
const queryParams = new URLSearchParams(location.search);
  const searchTerm = queryParams.get('query') || "";

  const matchData = list.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
   
  return (
   <>
    <div className=''>
    <div className='w-full md:w-3/4 lg:w-1/2 mx-auto mt-8 mb-33 '>
       <Table className='bg-red-200 border roundend-md overflow-hidden '>
  <TableCaption>A list of your product.</TableCaption>
  <TableHeader className=''>
    <TableRow>
      <TableHead className="">Id</TableHead>
      <TableHead>NAME</TableHead>
      <TableHead>PRICE</TableHead>
      
    </TableRow>
  </TableHeader>
  <TableBody>
    {matchData && matchData.map((item,key)=>(<TableRow>
      <TableCell className="font-medium">{item.id}</TableCell>
      <TableCell>{item.name}</TableCell>
      <TableCell>{item.price}</TableCell>
     
    </TableRow>))}
  </TableBody>
</Table>
    </div>
  </div>
   </>
  )
}

export default Search

import React from 'react'
import { ArrowRight } from "lucide-react";

function About() {
  return (
    <>
    <div className='grid grid-cols-1 md:grid-cols-2 bg-[color-mix(in_srgb,var(--color-blue-500),white)]  '>
      <div className='text-blue-900 flex justify-center items-center font-extrabold tracking-tighter text-4xl mt-9 mb-9 '>
   Here is some information about us <span className='items-center'><ArrowRight size={15} className=" h-9 w-9 ml-2 items-center" /></span>
      </div>
      <div className='flex justify-center items-center ml-2 tracking-tighter mt-9 mb-9 border border-gray-400 shadow-2xl p-6 mr-4 rounded-md text-blue-900'>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Amet deserunt minima facere
         dolorem repellat aperiam rerum dignissimos enim doloribus! Nobis, quae dolore. In quam autem
          velit excepturi quod. Ipsa tenetur at vel magnam fugiat natus. Vitae eos beatae vero, nostrum 
          impedit dolor quos debitis modi accusantium enim incidunt autem,
         mollitia error quod, voluptatibus iure! Aut ipsum repudiandae culpa dignissimos
         rem perspiciatis provident minus iure recusandae alias, officia ipsam corporis omnis. 
         necessitatibus natus. Maiores, qui perspiciatis.
      </div>
    </div>
    
    </>
  )
}

export default About

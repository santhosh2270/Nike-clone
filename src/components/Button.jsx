import React from 'react'

const Button = ({label,iconURL}) => {
  return (
   <button className='flex justify-center items-center gap-2 px-7 py-4 border font-montserrat text-lg leading-none
   bg-blue-500 rounded-full text-white hover:bg-blue-600 transition-all duration-30 font-semibold border-black hover:border-white'>
    
    {label}
    <img src={iconURL} alt='arrow right icon' className='m1-2 rounded-full w-5 h-5'/>
   </button>
  )
}

export default Button
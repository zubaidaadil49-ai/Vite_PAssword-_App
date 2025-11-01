import React from 'react'

const Footer = () => {
    return (
        <div className="text-amber-50  bg-slate-700 w-full">
            <div>
                <h1 className='text-2xl text font-bold text-center'>
                    <span className='text-green-400'>&lt;</span>
                    <span>Pass</span>
                    <span className='text-green-400'>OP/&gt;</span></h1>
            </div>
           <div className='flex justify-center items-center p-2 gap-0.5'> 
            <span> created by harry </span>
               <img  width={15} src="icons/heart.png" alt="" />
            <span >With lots of Love </span>
           </div>
        </div>
    )
}

export default Footer

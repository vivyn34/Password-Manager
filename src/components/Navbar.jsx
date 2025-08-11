import React from 'react'

const Navbar = () => {
  return (
    <nav className='logo flex justify-between bg- rounded-2xl h-20'>
         <div className='font-serif text-violet-800 text-4xl px-4 py-3'>&lt;PassOP/&gt;</div>
        <ul className='flex gap-7 mx-4 py-3'>
            <a href='/' className='hover:font-bold text-purple-600'>HOME</a>
            <a href='/' className='hover:font-bold text-purple-600'>MENU</a>
             <a href='/' className='hover:font-bold text-purple-600'>CONTACT</a>
        </ul>
       
    </nav>
      
  )
}

export default Navbar

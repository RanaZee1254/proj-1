import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between'>
      <h4 className='bg-black text-white px-3 py-1 rounded-full uppercase'>Target Audience</h4>
      <button className='bg-gray-200 px-3 py-1 uppercase rounded-full tracking-widest text-xs'>
        Digital banking platform
        </button>
    </div>
  )
}

export default Navbar

import React from 'react'

const Navbar = () => {
  return (
<nav className="bg-slate-800 text-amber-50 px-6 py-4">
  <div className="flex flex-col md:flex-row md:justify-between md:items-center">
    <div className="font-bold text-2xl mb-4 md:mb-0">
      <span className="text-green-400">&lt;</span>
      <span>Pass</span>
      <span className="text-green-400">OP/&gt;</span>
    </div>
<button className="flex items-center justify-center gap-2 bg-green-700 rounded-md p-1 sm:p-2 md:p-3 border border-black">
  <span className="text-amber-50 text-xs sm:text-sm md:text-base font-medium">GitHub</span>
  <img className="w-12 sm:w-5 md:w-6" src="icons/GitHub.svg" alt="GitHub" />
</button>
  </div>
</nav>

  )
}

export default Navbar

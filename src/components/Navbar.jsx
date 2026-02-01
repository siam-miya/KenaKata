import React from 'react'
import { Link } from 'react-router'

const Navbar = () => {
  return (
    <nav className='bg-blue-950 py-5 px-5'>
    <div className="container">
        <div className='grid grid-cols-3 items-center justify-center'>
            <div>
                <Link to="/"><h1 className='font-bold text-2xl text-white'>KenaKata</h1></Link>
            </div>
            <ul className='flex items-center justify-center gap-5'>
                <li>
                    <Link className='text-white font-bold' to="/">Home</Link>
                </li>
                <li>
                    <Link className='text-white font-bold' to="/about">About</Link>
                </li>
                <li>
                    <details className="dropdown">
                    <summary className="btn m-1 bg-blue-950 text-white border-0 font-bold">see our collection</summary>
                    <ul className="menu dropdown-content bg-blue-400 rounded-2 z-1 w-52 p-4 shadow-sm">
                      <li><a>Men's Collection</a></li>
                      <li><a>Women's Collection</a></li>
  </ul>
</details>
                </li>
                <li>
                    <Link className='text-white font-bold' to="/shoe">Shoe</Link>
                </li>
                <li>
                    <Link className='text-white font-bold' to="/contact">Contact</Link>
                </li>
            </ul>
            <div className='flex items-center justify-end'>
              <Link className='bg-green-400 text-white cursor-pointer py-2 px-6 border-0 rounded-full' to="/signup">SignUp</Link>
            </div>
        </div>
    </div>
    </nav>
  )
}

export default Navbar

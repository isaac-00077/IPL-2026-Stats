import React from 'react'
import { Outlet } from 'react-router-dom';
import { Link } from 'react-router-dom';
import InPageNavigation from './InPageNavigation';
function Navbar() {
  return (
    <>
  <div className='mx-auto flex min-h-screen w-full max-w-6xl flex-col items-stretch bg-[#22242a] text-[#e8e8e8] shadow-2xl shadow-black/20'>
              <InPageNavigation teams={[{title:"MATCHES", path: '/'},{title:"NEWS", path: '/news'}, {title:"TABLE", path: '/pointsTable'}]}>

              </InPageNavigation>
              {/* <Link to={'/'}><h1>Matches</h1></Link>
              <Link to={'/pointsTable'}><h1>Table</h1></Link> */}
          
          <Outlet/>
       </div> 
    </>
  )
}

export default Navbar
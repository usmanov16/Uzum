import React from 'react'
import { Outlet } from 'react-router-dom'

function Mainlayout() {
  return (
    <>
    <header>Header</header>
    <main>
        <Outlet/>
    </main>
    
    </>
  )
}

export default Mainlayout
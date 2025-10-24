import React from 'react'
import { Outlet } from 'react-router-dom'

function Mainlayout() {
  return (
    <>
    <header>Header</header>
    <main className='grow'>
        <Outlet/>
    </main>
    <footer>Footer</footer>
    </>
  )
}

export default Mainlayout
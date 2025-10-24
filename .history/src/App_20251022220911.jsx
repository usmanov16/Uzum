import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Home } from './pages'

function App() {
  const router = createBrowserRouter({
    {
      path: "/",
      element: <Home/>
    }
  })
  return (
    <div>App</div>
  )
}

export default App
import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Home } from './pages'
import Mainlayout from './layouts/Mainlayout'

function App() {
  const router = createBrowserRouter({
    {
      path: "/",
      element: <Mainlayout/>,
      children: [
        {
          index: true,
          element: <Home/>
        },
        {
          path: "/product",
          element:
        }
      ]
    },
  })
  return (
    <div>App</div>
  )
}

export default App
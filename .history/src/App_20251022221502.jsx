import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import { Home, Product } from './pages'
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
          element: <Product/>
        }
      ]
    },
  })
  return (
    Router
  )
}

export default App
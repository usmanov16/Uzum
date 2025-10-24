import React from 'react'
import {request} from "../../utils/request"
function Home() {
    const getData = async ()=> {
        try {
            const response = await request.get("https://dummyjson.com/products")
            const data = await response.json()
        }
    }
  return (
    <div>Home</div>
  )
}

export default Home
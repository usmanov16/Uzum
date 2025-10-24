import React from 'react'
import {request} from "../../utils/request"
function Home() {
    const [data, setData] = 
    const getData = async ()=> {
        try {
            const response = await request.get("products")
            const data = await response.json()
        }
    }
  return (
    <div>Home</div>
  )
}

export default Home
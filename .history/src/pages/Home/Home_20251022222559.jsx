import React, { useEffect, useState } from 'react'
import {request} from "../../utils/request"
function Home() {
    const [data, setData] = useState(null)
    const getData = async ()=> {
        try {
            const response = await request.get("products")
            const data = await response.json()
            setData(data)
        } catch (error) {
            console.log(error);
            
        }
    }

    useEffect(()=> {
        
    })

  return (
    <div>Home</div>
  )
}

export default Home
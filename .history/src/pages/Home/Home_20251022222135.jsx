import React from 'react'

function Home() {
    const getData = async ()=> {
        try {
            const response = await fetch("https://dummyjson.com/products")
        }
    }
  return (
    <div>Home</div>
  )
}

export default Home
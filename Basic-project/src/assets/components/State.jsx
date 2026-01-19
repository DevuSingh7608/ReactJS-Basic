import React from 'react'


import { useState } from 'react'

export default function State() {
    const [count , setCount] = useState(0);
  return ( <button onClick={()=>{setCount(count + 1)}}>count:{count}</button>
  )
}

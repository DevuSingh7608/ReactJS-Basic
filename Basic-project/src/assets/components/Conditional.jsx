import React from 'react'
import { useState } from 'react';


// conditional rendering.
export default function Conditional() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <div className="container">
        {isLoggedIn ? (
            <>
            <h1> Welcome Devu </h1>
            <button onClick={()=>setIsLoggedIn(false)}>Logout</button>
            </>
        ):(
            <>
            <h1>Please Login</h1>
            <button onClick={()=>setIsLoggedIn(true)}>Login</button>
            </>
        )

        }
    </div>
  )
}

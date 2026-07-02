import React, { useState } from 'react'
import './App.css'

function Task1() {
  const [name, setName] = useState(" ");

  return (
    
    <div>
     <h2>Live Name Preview</h2>
      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => {setName(e.target.value)
          console.log(e.target.value);
        }
        }
      />
       <h1>Hello, {name}!</h1>
    </div>
  )
}

export default Task1
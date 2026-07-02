import React, { useState } from 'react'
import './App.css'


function Task3() {
  const [text, setText] = useState("");

    return (
      <div>
        <h2>Live Character Counter</h2>

        <textarea
          value="text"
          placeholder="Enter some text"
          value={text}
          onChange={(e) => {setText(e.target.value)
            console.log(e.target.value);
          }}
        />
        <p>You entered: {text}</p>
        <p>Characters: {text.length}</p>
      </div>
    )
}
export default Task3

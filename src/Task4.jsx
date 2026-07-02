import React from 'react';
import { useState } from 'react';
import './App.css';

function Task4() {  

    const [color, setColor] = React.useState("");

    return (
      <div>
        <h2>Favourite Color Preview</h2>
        <input
          type="text"
          placeholder="Enter your favourite color"
            value={color}
            onChange={(e) => {setColor(e.target.value)
            console.log(e.target.value);
            }}
        />

        <div
         style={{ backgroundColor: color,
          width: '100%',
           height: '100px',
           border: '1px solid black',
           marginTop: '20px',}}>

           
        <p>Your favourite color is: {color}</p>
      </div>
      </div>
    )
}
export default Task4


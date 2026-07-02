import React, { useState } from 'react'
import './App.css'

function Task2() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

    return (
      <div>
        <h2>Student Profile</h2>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => {setName(e.target.value)
            console.log(e.target.value);
          }}

        />
        <input
          type="text"
          placeholder="Enter your course"
          value={course}
          onChange={(e) => {setCourse(e.target.value)
            console.log(e.target.value);
          }}
        />

        <br />
        <br />


        <p>Name: {name}</p>
        <p>Course: {course}</p>
      </div>
    )
}
export default Task2
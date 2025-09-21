import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Button({ onClick }) {
  const mystyles = {
    color: "red",
    fontSize: "20px",
    backgroundColor: "lightyellow"
  };

  const name = "Save changes";

  return (
    <>
      <button onClick={onClick} style={mystyles}>
        {name}
      </button>
    </>
  );
}

function App() {
  const [color, setColor] = useState("red");

  return (
    <>
      <h1>{color}</h1>

      <input
        type="text"
        placeholder="Enter color"
        onChange={(e) => setColor(e.target.value)}
      />

      <div
        style={{
          backgroundColor: color,
          width: "100%",
          height: "100px",
          marginTop: "20px",
          border: "1px solid black"
        }}
      ></div>

      <Button onClick={() => setColor("blue")} />
    </>
  )
}

export default App

import { useState } from 'react'
import Dice from './Components/Dice'
import './App.css'

function App() {
  const [num, setNumber] = useState(1);

  function diceNumber () {
    console.log("hello dice")
    const number = Math.floor(Math.random()*6+1);
    console.log(number)
    setNumber(number); 
  }

  return (
    <div className="container text-center">
      <h1>🎲 Dice Roller</h1>

      <Dice value={num} />

      <button className='btn' onClick={diceNumber}>Roll Dice</button>
    </div>
  )
}

export default App


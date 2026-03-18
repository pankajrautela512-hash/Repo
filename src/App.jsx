import React, { useState } from 'react'

export default function App() {
  const [inputValue, setInputValue] = useState(["", "", "", "", ""])
  const [result, setResult] = useState("")
  const handle = (index, value) => {
    const newInput = [...inputValue];
    newInput[index] = value;
    setInputValue(newInput)
    console.log(inputValue)
  }

  const MaxValue = () => {
    const number = inputValue.map(Number);
    if (number.some(isNaN)) {
      setResult("please enter valid num")
      return;
    }
    setResult(`Bigger  number  is : ${Math.max(...number)}`)
  }
  return (
    // <div>App</div>
    <>
      <h1> enter 5 number </h1>
      {
        inputValue.map((value, index) => (
          <input key={index}
            value={value}
            onChange={(e) => handle(index, e.target.value)} />
        ))
      }
      <p> {result}</p>
      <button onClick={MaxValue}> find max value</button>






    </>

  )
}

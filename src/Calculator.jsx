import React, { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
  const [value, setValue] = useState("");

  const handleClick = (val) => setValue(value + val);

  const clear = () => setValue("");

  const calculate = () => {
    setValue(eval(value).toString())
  };


  const sin = () => setValue(Math.sin(parseFloat(value)).toString());
  const cos = () => setValue(Math.cos(parseFloat(value)).toString());
  const log = () => setValue(Math.log10(parseFloat(value)).toString());

  return (
    <div className="calculator">
      <h2>Calculator</h2>

      <input className="display" value={value} readOnly />

      <div className="buttons">
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button className="operator" onClick={() => handleClick("+")}>+</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button className="operator" onClick={() => handleClick("-")}>-</button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button className="operator" onClick={() => handleClick("*")}>*</button>

        <button onClick={() => handleClick("0")}>0</button>
        <button className="equal" onClick={calculate}>=</button>
        <button className="clear" onClick={clear}>C</button>
        <button className="operator" onClick={() => handleClick("/")}>/</button>
      </div>

      <div className="scientific">
        <button onClick={sin}>sin</button>
        <button onClick={cos}>cos</button>
        <button onClick={log}>log</button>
      </div>
    </div>
  );
}
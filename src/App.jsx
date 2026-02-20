import React from "react"
import "./App.css"
import { useDispatch, useSelector } from "react-redux"
import { incNumber, decNumber } from "./actions";
function App() {
  const myState = useSelector((state)  => state.changeTheNumber);
const dispatch = useDispatch();
  return (
    <>
    <div className="container">
      <h1>Increment/Decrement Counter</h1>
      <h4>using React and Redux</h4>
      <div className="quantity">
        <button onClick={() => dispatch(decNumber())} className="quantity__minus">-</button>
        <input type="text" name="quantity" className="quantity__input" value= {myState} />
        <button onClick={() => dispatch(incNumber())} className="quantity__plus">+</button>
      </div>
    </div>
    </>
  )
}

export default App

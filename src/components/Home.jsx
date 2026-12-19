import React from 'react'
import {useNavigate} from "react-router-dom"
export default function home() {
  const nav = useNavigate();
  // const fnName=()=>{

  // }
  return (
    <div>this is my code
      <button onClick={()=> nav("/aboutpage")}>About</button>
      <button onClick={()=> nav("/Product")}>Product</button>
      <button onClick={()=> nav("/State")}>State</button>
      <button onClick={()=> nav("/Form")}>Form</button>
    </div>
  )
}

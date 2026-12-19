import React from 'react'
import { useState, useEffect } from 'react'

export default function State() {
    // const [State, setState]=useState(IV)
    const[text,setText]=useState("SATHU")
    const[isDark, setisDark]=useState(false)
    const[number,setNumber]=useState(0)
    const addnum = ()=>{
        setNumber(number+1)
    }
     const remnum = ()=>{
        setNumber(number-1)
    }
    // ternary operator ?
    // useEffect(function,[dependency array])
    useEffect(()=>{
        console.log("hi this is useEffect")
    },[number, isDark])
    
     return (
    <div style={{
        backgroundColor:isDark?"black":"white"  }}>
    <p>{text}</p>
<button onClick={()=>setText("sathu")}>change text</button>
<br />
<button onClick={addnum}>+</button>
<p>{number}</p>
<button onClick={remnum}>-</button>
<button onClick={()=>setisDark(!isDark)}>toggle</button>
    </div>
  )
}

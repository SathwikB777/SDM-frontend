import React from 'react'
import {useNavigate} from "react-router-dom"
export default function about() {
  const nav = useNavigate();
  return (
    <div>about
<button onClick={()=>nav("/")}>Home</button>

    </div>
  )
}

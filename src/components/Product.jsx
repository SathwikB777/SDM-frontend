import React from 'react'
import Card from './Card'
import ScreenImg from '../assets/image.png'
import {useNavigate} from "react-router-dom"
export default function Product() {
  const nav = useNavigate();

  return (
    <div>
        <div style={{display:"flex",gap:"50px"}}>
    <Card image={ScreenImg}/> 
    <Card/>
    <Card/>
    <Card/>
    </div>
    <button onClick={()=>nav("/")}>About</button>
</div>

  )
}

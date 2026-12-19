//input
//function
//export

import react from "react";
import Card from "./components/Card"
import"./app.css";
import {BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "./components/Home";
import About from "./components/About";
import Product from "./components/Product";
import State from "./components/State";
import Form from "./components/Form";
export default function App(){
//javascript
return(
// design html like code 
<>
<BrowserRouter>
<Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/aboutpage"  element={<About/>} />
    <Route path="/Product"  element={<Product/>} />
    <Route path="/State" element={<State/>}/>
    <Route path="/Form" element={<Form/>}/>
</Routes>
</BrowserRouter>
</>
)
}
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from 'react'
import Navbar from './project/navbar'
import Hero from './project/hero'
import About from './project/about'
import Produit from './project/produit'
import Footer from "./project/footer";

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/about" element={<About />} />
        <Route path="/produit" element={<Produit />} /> 
        {/* Tes routes ici */}
        {/* <Route path="/" element={<Hero />} /> */}
        {/* <Route path="/about" element={<About />} /> */}
        {/* <Route path="/produit" element={<Produit />} /> */}
        
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App

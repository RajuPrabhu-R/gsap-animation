// import { useState } from 'react'
import Hero from './components/Hero'
import NavBar from './components/NavBar'
import './index.css'
// import { useGSAP } from "@gsap/react"
import { SplitText, ScrollTrigger } from "gsap/all"
import gsap from 'gsap'

gsap.registerPlugin(SplitText, ScrollTrigger);

function App() {

  return (
    <main>
      <NavBar />
      <Hero />
      <div className='h-dvh' />
    </main>
  )
}

export default App

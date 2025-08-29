import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Header'
// import Mid from "./mid.jsx"
import RollsRoyceSections from "./footer.jsx";

function App() {


  return (
    <>
      <Header/>
      {/* <Mid /> */}
      <RollsRoyceSections />
      
    </>
  )
}

export default App

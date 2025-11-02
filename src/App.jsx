import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './Components/NavBar'
import MobiConnectEmployee from './Pages/EmployePage'
import MobiConnectApproval from './Pages/ApprovalPage'
import { Routes, Route } from 'react-router-dom'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <Routes>
       
        <Route path="/" element={<MobiConnectEmployee />} />
        
       
        <Route path="/approval" element={<MobiConnectApproval />} />
      </Routes>
    </>
  )
}

export default App

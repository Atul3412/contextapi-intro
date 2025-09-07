import { useState } from 'react'
import './App.css'
import USerContextProvider from './context/UserContextProvider'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {
 

  return (
    <USerContextProvider>
       <h1>atul singh</h1>
       <Login/>
       <Profile/>
    </USerContextProvider>
  )
}

export default App

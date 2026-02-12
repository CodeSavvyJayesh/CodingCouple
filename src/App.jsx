import { useState } from 'react'
import reactLogo from './assets/react.svg'
import Navbar from './components/Navbar'
import viteLogo from '/vite.svg'
import AppRoutes from './routes/AppRoutes';
import './App.css'

function App() {
  const [count, setCount] = useState(0) 
  return <AppRoutes />
}

export default App

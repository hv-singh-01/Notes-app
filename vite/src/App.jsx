import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './navbar.jsx'
import Form from './form.jsx'




function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <Navbar />
      <Form />
      
    </div>
  )
}

export default App;

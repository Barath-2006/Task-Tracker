import { BrowserRouter,Routes,Route } from 'react-router-dom'
import './App.css'
import {Home} from './pages/Home'
import {Login} from './pages/Login'
import {Register} from './pages/Register'
import {Task} from './pages/Task'
import { Navbar } from './component/Navbar'



function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/tasks" element={<Task />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App

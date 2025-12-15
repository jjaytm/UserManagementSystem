import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import Login from './Components/Login'
import Signup from './Components/Signup'
import Home from './Components/Home'
import EditUser from './Components/EditUser'
import {BrowserRouter, Routes, Route, Navigate} from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 1. This is the new "Front Door" - Redirects to Login */}
        <Route path='/' element={<Navigate to="/auth/adminlogin" />}></Route>

        {/* Existing Routes */}
        <Route path='/auth/adminlogin' element={<Login />}></Route>
        <Route path='/signup' element={<Signup />}></Route> 
        <Route path='/home' element={<Home />}></Route>
        <Route path='/edit_user/:id' element={<EditUser />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
import React, { useState } from 'react'
import './style.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    
    const [values, setValues] = useState({
        email: '',
        password: ''
    })

    const navigate = useNavigate()

    const handleSubmit = (event) => {
        event.preventDefault()
        axios.post('http://localhost:3000/auth/adminlogin', values)
        .then(result => {
            if(result.data.loginStatus) {
                navigate('/home') 
            } else {
                alert(result.data.Error)
            }
        })
        .catch(err => console.log(err))
    } 

  return (
    <div className='d-flex justify-content-center align-items-center vh-100 loginPage'>
        {/* Changed w-25 to w-40 for better visibility */}
        <div className='p-3 rounded w-40 border loginForm'>
            <h2>Login Page</h2>
            <form onSubmit={handleSubmit}>
                <div className='mb-3'>
                    <label htmlFor="email"><strong>Email:</strong></label>
                    <input type="email" name='email' autoComplete='off' placeholder='Enter Email'
                    onChange={(e) => setValues({...values, email : e.target.value})} className='form-control rounded-0'/>
                </div>
                <div className='mb-3'>
                    <label htmlFor="password"><strong>Password:</strong></label>
                    <input type="password" name='password' placeholder='Enter Password'
                    onChange={(e) => setValues({...values, password : e.target.value})} className='form-control rounded-0'/>
                </div>

                {/* Login Button */}
                <button className='btn btn-success w-100 rounded-0 mb-2'>Log in</button>

                <div className='mb-1'>
                    <input type="checkbox" name="tick" id="tick" className='me-2'/>
                    <label htmlFor="password">You agree with terms & conditions</label>
                </div>
            </form>

            {/* The Sign Up Button */}
            <div className='mt-2'>
                <button 
                    className='btn btn-outline-light w-100 rounded-0' 
                    onClick={() => navigate('/signup')}
                >
                    Create Account
                </button>
            </div>
        </div>
    </div>
  )
}

export default Login
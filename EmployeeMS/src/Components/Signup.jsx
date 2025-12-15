import React, { useState } from 'react'
import './style.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Signup = () => {
    
    // 1. State for all 4 required fields
    const [values, setValues] = useState({
        name: '',
        email: '',
        password: '',
        phone: ''
    })

    const navigate = useNavigate()

    const handleSubmit = (event) => {
        event.preventDefault()
        // 2. Send data to the new backend route
        axios.post('http://localhost:3000/auth/signup', values)
        .then(result => {
            if(result.data.status) {
                // If success, go back to Login page
                navigate('/auth/adminlogin')
            } else {
                alert(result.data.Error)
            }
        })
        .catch(err => console.log(err))
    }

  return (
    <div className='d-flex justify-content-center align-items-center vh-100 loginPage'>
        <div className='p-3 rounded w-50 border loginForm'>
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit}>
                
                {/* Name Field */}
                <div className='mb-3'>
                    <label htmlFor="name"><strong>Name:</strong></label>
                    <input type="text" name='name' placeholder='Enter Name'
                    onChange={(e) => setValues({...values, name : e.target.value})} className='form-control rounded-0'/>
                </div>

                {/* Email Field */}
                <div className='mb-3'>
                    <label htmlFor="email"><strong>Email:</strong></label>
                    <input type="email" name='email' autoComplete='off' placeholder='Enter Email'
                    onChange={(e) => setValues({...values, email : e.target.value})} className='form-control rounded-0'/>
                </div>

                {/* Phone Field */}
                 <div className='mb-3'>
                    <label htmlFor="phone"><strong>Phone:</strong></label>
                    <input type="text" name='phone' placeholder='Enter Phone Number'
                    onChange={(e) => setValues({...values, phone : e.target.value})} className='form-control rounded-0'/>
                </div>

                {/* Password Field */}
                <div className='mb-3'>
                    <label htmlFor="password"><strong>Password:</strong></label>
                    <input type="password" name='password' placeholder='Enter Password'
                    onChange={(e) => setValues({...values, password : e.target.value})} className='form-control rounded-0'/>
                </div>

                {/* Submit Button */}
                <button className='btn btn-success w-100 rounded-0 mb-2'>Sign up</button>
                
                <div className='mb-1'>
                    <label>Already have an account?</label>
                    {/* Link back to Login */}
                    <button type="button" className='btn btn-outline-light w-100 rounded-0 mt-2' onClick={() => {navigate('/auth/adminlogin')}}> Log in </button>
                </div>
            </form>
        </div>
    </div>
  )
}

export default Signup
import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import './style.css'

const EditUser = () => {
    const {id} = useParams() // Get the ID from the URL
    const navigate = useNavigate()
    
    const [values, setValues] = useState({
        name: '',
        email: '',
        password: '', // Password included as per [cite: 37]
        phone: ''
    })

    // 1. Fetch the user's current data
    useEffect(() => {
        axios.get('http://localhost:3000/auth/user/'+id)
        .then(result => {
            setValues({
                ...values,
                name: result.data.Result[0].name,
                email: result.data.Result[0].email,
                password: result.data.Result[0].password,
                phone: result.data.Result[0].phone,
            })
        })
        .catch(err => console.log(err))
    }, [])

    // 2. Send the updates
    const handleSubmit = (e) => {
        e.preventDefault()
        axios.put('http://localhost:3000/auth/edit_user/'+id, values)
        .then(result => {
            if(result.data.status) {
                navigate('/home') // Go back to the list
            } else {
                alert(result.data.Error)
            }
        })
        .catch(err => console.log(err))
    }

  return (
    <div className='d-flex justify-content-center align-items-center vh-100 loginPage'>
        <div className='p-3 rounded w-50 border loginForm'>
            <h2>Edit User</h2>
            <form onSubmit={handleSubmit}>
                <div className='mb-3'>
                    <label htmlFor="name"><strong>Name:</strong></label>
                    <input type="text" name='name' value={values.name}
                    onChange={(e) => setValues({...values, name : e.target.value})} className='form-control rounded-0'/>
                </div>
                <div className='mb-3'>
                    <label htmlFor="email"><strong>Email:</strong></label>
                    <input type="email" name='email' autoComplete='off' value={values.email}
                    onChange={(e) => setValues({...values, email : e.target.value})} className='form-control rounded-0'/>
                </div>
                 <div className='mb-3'>
                    <label htmlFor="phone"><strong>Phone:</strong></label>
                    <input type="text" name='phone' value={values.phone}
                    onChange={(e) => setValues({...values, phone : e.target.value})} className='form-control rounded-0'/>
                </div>
                <div className='mb-3'>
                    <label htmlFor="password"><strong>Password:</strong></label>
                    <input type="text" name='password' value={values.password}
                    onChange={(e) => setValues({...values, password : e.target.value})} className='form-control rounded-0'/>
                </div>
                <button className='btn btn-success w-100 rounded-0 mb-2'>Update User</button>
            </form>
        </div>
    </div>
  )
}

export default EditUser
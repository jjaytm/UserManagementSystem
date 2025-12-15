import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom' // 1. Import useNavigate

const Home = () => {
  const [users, setUsers] = useState([])
  const navigate = useNavigate() // 2. Activate the hook

  useEffect(() => {
    loadUsers();
  }, [])

  const loadUsers = () => {
      axios.get('http://localhost:3000/auth/get_users')
      .then(result => {
          if(result.data.status) {
              setUsers(result.data.Result)
          } else {
              alert(result.data.Error)
          }
      })
      .catch(err => console.log(err))
  }

  const handleDelete = (id) => {
      if(window.confirm("Are you sure you want to delete this user?")) {
          axios.delete('http://localhost:3000/auth/delete_user/'+id)
          .then(result => {
              if(result.data.status) {
                  loadUsers() 
              } else {
                  alert(result.data.Error)
              }
          })
      }
  }

  // 3. The Logout Function
  const handleLogout = () => {
    // Navigate back to the Login Page
    navigate('/auth/adminlogin')
  }

  return (
    <div className='d-flex justify-content-center align-items-center vh-100 loginPage'>
        <div className='p-3 rounded w-50 border loginForm'>
            
            {/* Header Area with Title and Logout Button */}
            <div className='d-flex justify-content-between align-items-center mb-3'>
                <h2>User List</h2>
                <button className='btn btn-danger' onClick={handleLogout}>
                    Logout
                </button>
            </div>

            <div className='mt-3'>
                <table className='table table-dark'>
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u.id}>
                                <td>{u.name}</td>
                                <td>{u.email}</td>
                                <td>{u.phone}</td>
                                <td>
                                    <Link to={`/edit_user/${u.id}`} className='btn btn-info btn-sm me-2'>
                                        Edit
                                    </Link>
                                    <button 
                                        className='btn btn-warning btn-sm'
                                        onClick={() => handleDelete(u.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    </div>
  )
}

export default Home
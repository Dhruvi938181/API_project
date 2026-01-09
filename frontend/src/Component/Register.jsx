import axios from 'axios'
import { useState } from "react"
import { useNavigate } from 'react-router-dom'
const Register = () => {
    const [form,setForm]=useState({})
    const navigate=useNavigate()
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }

    const handleSubmit=async()=>{
        await axios.post('http://localhost:7800/signup',form)
        alert('signup successful')
        navigate('/')
    }
  return (
    <div>
       <h2>Register</h2>
      <input type="text" placeholder='name' name="name" onChange={handleChange}/>
      <input type="email" placeholder='email' name="email" onChange={handleChange}/>
      <input type="password" placeholder="password" name="password" onChange={handleChange}/>
      <button onClick={handleSubmit}>Register</button>
    </div>
  )
}

export default Register

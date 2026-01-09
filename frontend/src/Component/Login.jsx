import axios from 'axios'
import { useState } from "react"

const Login = () => {
 const [form,setForm]=useState({})
    const handleChange=(e)=>{
        setForm({...form,[e.target.name]:e.target.value})
    }

    const handleSubmit=async()=>{
        const res=await axios.post('http://localhost:7800/login',form)
        localStorage.setItem("token",res.data.token)
        alert('login successful')
    }
  return (
    <div>
      <h2>Login</h2>
      <input type="email" placeholder='email' name="email" onChange={handleChange}/>
      <input type="password" placeholder="password"  name="password" onChange={handleChange}/>
      <button onClick={handleSubmit}>login</button>
    </div>
  )
}

export default Login

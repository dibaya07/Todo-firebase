import {  signInWithEmailAndPassword } from 'firebase/auth'
import React, { useState } from 'react'
import { auth } from '../firebase'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const handleLogin = ()=>{
        signInWithEmailAndPassword(auth,email,password)
        .then(()=>alert('login successful'))
        .catch(()=>alert('login fail'))

        setEmail('')
        setPassword('')
    }

    
  return (
    <div>
      <h2>Login</h2>
      <input type="text" placeholder='Email' onChange={(e)=>setEmail(e.target.value)}/>
      <input type="text" placeholder='password'onChange={(e)=>setPassword(e.target.value)}/>
      <button onClick={handleLogin}>Login</button>
    </div>
  )
}

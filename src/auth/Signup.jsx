import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

export default function Signup() {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const handleSignUp = ()=>{
            createUserWithEmailAndPassword(auth,email,password)
            .then(()=>alert('signup successful'))
            .catch(()=>alert('signup fail'))
        
    }
    

  return (
    <div>
        <h2>Sign up</h2>
      <input type="text" placeholder='Email' onChange={(e)=>setEmail(e.target.value)}/>
      <input type="text" placeholder='Password' onChange={(e)=>setPassword(e.target.value)}/>
      <button onClick={handleSignUp}>SignUp</button>
    </div>
  )
}

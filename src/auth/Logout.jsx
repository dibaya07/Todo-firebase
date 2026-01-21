import { signOut } from 'firebase/auth'
import React from 'react'
import { auth } from '../firebase'

export default function Logout() {

    const handleLogout = ()=>{
        signOut(auth)
        .then(()=>alert('Logout successful'))
        .catch(()=>alert('Logout fail'))
    }
  return (
    <div>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

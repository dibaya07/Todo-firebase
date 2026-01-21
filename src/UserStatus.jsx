import { onAuthStateChanged } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { auth } from './firebase'

export default function UserStatus() {
    const [user, setUser] = useState(null)
    useEffect(() => {
       const userInfo = onAuthStateChanged(auth,(currentUser)=>{
        setUser(currentUser)
    })
    
      return () => userInfo()
    }, [])
    
   
  return (
    <div>
      {user && <span>Loggin as : {user.email}</span>}
    </div>
  )
}

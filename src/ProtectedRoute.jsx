import { onAuthStateChanged } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { auth } from './firebase'
import Login from './auth/Login'
import Signup from './auth/Signup'

export default function ProtectedRoute({children}) {
const [user, setUser] = useState(null)
const [loading, setLoading] = useState(true)

 useEffect(() => {
   const userInfo = onAuthStateChanged(auth, (currentUser)=>{
    setUser(currentUser)
    setLoading(false)
   })
   return ()=> userInfo()
 }, [])

 if(loading) return  <p>Loading...</p>

 if(!user) return <div>Need to Login <Login/> or <Signup/> </div>

  return (children)
}

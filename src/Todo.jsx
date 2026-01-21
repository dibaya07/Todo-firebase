import { addDoc, collection,   deleteDoc,   doc,   limit,   onSnapshot,  orderBy,  query, serverTimestamp,  startAfter,  updateDoc, where } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { auth, db } from './firebase'
import ImageUploader from './ImageUploader'

export default function Todo() {
    const [text, setText] = useState('')
    const [todos, setTodos] = useState([])
    const [lastDoc, setLastDoc] = useState(null)

    const firstLoad = ()=>{
        const q = query(collection(db,'todos'),
              where('userId', '==',auth.currentUser.uid),
            orderBy('createdAt','desc'),
        limit(11))
         onSnapshot(q,(snapshot)=>{
            const list = snapshot.docs.map((doc)=>({
                id:doc.id, ...doc.data()
            }))
            setTodos(list)
                setLastDoc(snapshot.docs[snapshot.docs.length - 1])

        })

    }

        // const lastData ;

        // const nextQuery =  query(collection(db,'todos'),
        //       where('userId', '==',auth.currentUser.uid),
        //     orderBy('createdAt','desc'),
        //     startAfter(),
        // limit(10))

    useEffect(() => {
        const unsubAuth = auth.onAuthStateChanged((user)=>{
            if(!user) return;
             firstLoad()
        })
      return () => {
        unsubAuth()
        firstLoad()
      }
    }, [])


    const loadMore = ()=>{
        if(!lastDoc) return;
         
        const nextQuery = query(collection(db,'todos'),
    where('userId','==',auth.currentUser.uid),
    orderBy('createdAt','desc'),startAfter(lastDoc),
        limit(10))

        onSnapshot(nextQuery,(snapshot)=>{
            const newTodos = snapshot.docs.map((doc)=>({
                id:doc.id, ...doc.data()
            }))
            setTodos(prev=>[...prev, ...newTodos])
            setLastDoc(snapshot.docs[snapshot.docs.length - 1])
        })
    }

    const AddTodo = async()=>{
         if(!text.trim()) return;
        if(!auth.currentUser) return
        await addDoc(collection(db,'todos'),{
            text,
            completed:false,
            userId:auth.currentUser.uid,
            createdAt:serverTimestamp()
        })
        setText('')
       
    }
    const toggleTodo = async(id,completed)=>{
        await updateDoc(doc(db,'todos',id),{
            completed : !completed
        })
    }

    const deleteTodo = async(id)=>{
       await deleteDoc(doc(db,'todos', id))
    }
    
  return (
    <>
    <div>
      <input type="text" placeholder='add task' value={text} onChange={(e)=>setText(e.target.value)}/>
      <button onClick={AddTodo}>Add</button>
      <ul>
        {todos.length > 0 && todos.map(item=>(
            <li key={item.id}>
                <input type="checkbox" checked={item.completed} onChange={()=>toggleTodo(item.id,item.completed)}/>
               <span style={{textDecoration : item.completed ? "line-through" : "none"}}> {item.text}</span>
                <button onClick={()=>deleteTodo(item.id)}>Delete</button>
                </li>
        ))}
        <button onClick={loadMore}>Load more </button>
      </ul>
    </div>
    <ImageUploader/>
    </>
  )
}

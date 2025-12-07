import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth'
import React, { useEffect, useState } from 'react'
import { auth } from '../firebase/firebase.init'
import { AuthContext } from './AuthContext'



const googleProvider = new GoogleAuthProvider()


const AuthProvider = ({ children }) => {

    const [ user, setUser] = useState(null);
    const[ loading, setLoading] = useState( true)

    const creatUser = (email, password) =>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth , email , password)
    }

    const singInUser = (email , password) =>{
         return signInWithEmailAndPassword(auth , email ,password)
    }
    const signInWithGoogle = () => {
        setLoading(true)
        return signInWithPopup(auth , googleProvider)
    }

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
              setUser(currentUser)
              setLoading(false)
        })

        return()=>{
            unsubscribe()
        }
    },[])
    

    const authinfo= {
    creatUser,
    singInUser,
    signInWithGoogle,
    user,
    loading
    }
  return (
    <AuthContext value = {authinfo}>
        {children}

    </AuthContext>
  )
}

export default AuthProvider
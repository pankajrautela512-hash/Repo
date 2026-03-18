import React, { useState } from 'react'
import { adduser, finduser } from './Database'
import { useNavigate } from 'react-router-dom';
export default function RegisterId() {
    const [id, setId] = useState("")
    const [password, setPassword] = useState("")
    const navigate = useNavigate();
    const handle = () => {
        if (!id || !password) {
            alert('Please provide both ID and password.')
            return
        }

        const existing = finduser(id, password)
        if (existing) {
            alert('User already exists. Please log in.')
            navigate('/login')
            return
        }

        adduser({ id, password })
        alert("Register successful")
        navigate("/login")
    }

    return (
        <>
            <h1> Register page</h1>
            <input type='text' value={id} onChange={(e) => setId(e.target.value)} />
            <input type='password' value={password} onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handle}> Register </button>
        </>
    )
}

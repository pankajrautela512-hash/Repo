import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
    return (
        <>
            <Link to='/' > Home</Link>
            <Link to='/registerid' > Register</Link>
            <Link to='/login' > Login</Link>
            <Link to='/dashboard' > Dashboard </Link>
        </>
    )
}

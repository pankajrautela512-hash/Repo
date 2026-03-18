import React from 'react'
import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <>
    <Link to='/'> Home</Link>
    <Link to='/registerid'> Register user</Link>
    <Link to='/login'> Login</Link>
    <Link to='/dashboard'> Dashboard</Link>
    <Link to='/profile'> Profile</Link>
    </>
  )
}

import React from 'react'

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"))
  return (
    <div>
      <h1>Profile</h1>
      {user ? (
        <div>
          <p>ID: {user.Id}</p>
          <p>Password: {user.password}</p>
        </div>
      ) : (
        <p>No user data</p>
      )}
    </div>
  )
}

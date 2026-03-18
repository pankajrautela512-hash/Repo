import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import Calculator from './Calculator.jsx'
import Combine from './Combine.jsx'
import ProtectedRoute from "./ProtectedRoute";
// import Login from './Login.jsx'
// import Authe from './Authe.jsx'
import { GoogleOAuthProvider } from "@react-oauth/google";
// import Authe from './Authe.jsx'
// import RegisterId from './RegisterId.jsx'
import Google from './Google';

import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Home from './Home';
import Login from './Login.jsx'
import LoginPage from './Pages/LoginPage.jsx'
import AdminPanel from './Pages/AdminPanel.jsx'
import UserPanel from './Pages/UserPanel.jsx'
import Protect from './routes/Protect.jsx'
// import Dashboard from './Dashboard.jsx'
// import Profile from './authorization/Profile.jsx'
// import RegisterUser from './authorization/RegisterUser.jsx'
// import LoginPage from './authorization/LoginPage';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <BrowserRouter>
      <GoogleOAuthProvider clientId='871656097832-5c5er6fv7777m9qnghb1p5tp4sijq236.apps.googleusercontent.com'>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/registerid" element={<RegisterId />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin" element={
            <Protect>
              <AdminPanel />
            </Protect>
          } />
          <Route path="/user" element={
            <Protect>
              <UserPanel />
            </Protect>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />

          <Route path="/google" element={<Google />} />

        </Routes>
      </GoogleOAuthProvider>
    </BrowserRouter>
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>  */}
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />

        <Route path="/admin" element={
          <Protect>
            <AdminPanel />
          </Protect>

        } />
        <Route path="/user" element={<UserPanel />} />


      </Routes>
    </BrowserRouter>

    {/* <RegisterUser /> */}
  </StrictMode>,
)

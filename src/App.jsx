import React, { useEffect } from  'react';
import { Routes, Route, useNavigate } from 'react-router-dom'
import { onAuthStateChanged } from 'firebase/auth';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home/Home'
import Login from './pages/Login/Login'
import Player from './pages/Player/Player'
import Search from './pages/Search/Search'
import { auth, isFirebaseReady } from './firebase';


const App  = () => {

  const navigate = useNavigate();

  // Login aagi irunthaa Home-ku, logout aanaa Login page-ku anuppurom
  useEffect(() => {
    if (!isFirebaseReady) return;
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("Logged In");
        // Login page-la irunthaa mattum Home-ku anuppurom,
        // matha pages (search, player) refresh panna appadiye irukkum
        if (window.location.pathname === '/login') navigate('/');
      } else {
        console.log("Logged Out");
        navigate('/login');
      }
    });
    return unsubscribe;
  }, [])

  return (
    <div>
      <ToastContainer theme='dark'/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/player/:id' element={<Player/>}/>
        <Route path='/search' element={<Search/>}/>
      </Routes>
    </div>
  )

}

export default App

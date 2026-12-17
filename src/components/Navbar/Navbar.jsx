import React, { useEffect, useRef, useState } from 'react';
import './Navbar.css'
import logo from '../../assets/logo.png'
import search_icon from '../../assets/search_icon.svg'
import bell_icon from '../../assets/bell_icon.svg'
import profile_img from '../../assets/profile_img.png'
import caret_icon from '../../assets/caret_icon.svg'
import { logout } from '../../firebase';
import { useNavigate, useSearchParams } from 'react-router-dom';

const Navbar = () => {

  const navRef = useRef();
  const inputRef = useRef();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Search box open-aa irukkaa, ulla enna type pannirukkom
  const [showSearch, setShowSearch] = useState(Boolean(searchParams.get('q')));
  const [searchText, setSearchText] = useState(searchParams.get('q') || '');

  // 80px-ku mela scroll panna navbar-ku dark background
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 80) {
        navRef.current.classList.add('nav-dark');
      } else {
        navRef.current.classList.remove('nav-dark');
      }
    }
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  // Search icon click panna box open aagi, cursor ulla pogum
  const toggleSearch = () => {
    if (showSearch && searchText.trim()) {
      handleSearch();
      return;
    }
    setShowSearch(!showSearch);
    setTimeout(() => inputRef.current && inputRef.current.focus(), 0);
  }

  const handleSearch = (event) => {
    if (event) event.preventDefault();
    const text = searchText.trim();
    if (text) navigate(`/search?q=${encodeURIComponent(text)}`);
  }

  return (
    <div ref={navRef} className='navbar'>
      <div className="navbar-left">
        <img src={logo} alt="" onClick={() => navigate('/')} className='navbar-logo'/>
        <ul>
          <li onClick={() => navigate('/')}>Home</li>
          <li>TV Shows</li>
          <li>Movies</li>
          <li>New & Popular</li>
          <li>My List</li>
          <li>Browse by Languages</li>
        </ul>
      </div>

      <div className="navbar-right">
        <form className={`navbar-search ${showSearch ? 'open' : ''}`} onSubmit={handleSearch}>
          <img src={search_icon} alt="" className='icons' onClick={toggleSearch}/>
          <input
            ref={inputRef}
            type="text"
            placeholder='Titles, movies...'
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </form>
        <p>Children</p>
        <img src={bell_icon} alt="" className='icons'/>
        <div className="navbar-profile">
          <img src={profile_img} alt="" className='profile'/>
          <img src={caret_icon} alt="" />
          <div className="dropdown">
            <p onClick={() => logout()}>Sign Out of Netflix</p>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Navbar

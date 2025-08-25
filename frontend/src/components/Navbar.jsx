   import React from 'react';
   import { Link } from 'react-router-dom';


   import logo1 from '../assets/legal.png'

   import './Nav.css'

   const Navbar = () => {
       return (
           <nav className='navbar'>
                <img src={logo1} alt="Coolie Logo" className='logo-image' />
               <h1 className='he'>HAMMER </h1>
               <ul className="nav-links">
                   <li><Link to="/">Home</Link></li>
                   <li><Link to="/login">Login</Link></li>
                   <li><Link to="/about">About</Link></li>
               </ul>
           </nav>
       );
   };

   export default Navbar;
   
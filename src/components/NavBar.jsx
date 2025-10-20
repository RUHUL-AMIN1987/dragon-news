import React from 'react';
import { Link, NavLink } from 'react-router';
import user from '../assets/user.png'

const NavBar = () => {
    return (
        <div className='flex justify-between'>
            <div></div>
            <div className='flex gap-5'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className='flex items-center gap-5'>
                <img src={user} alt="" />
                <Link to="/auth/login" className='btn bg-gray-500 text-white font-semibold'>Login</Link>
            </div>
        </div>
    );
};

export default NavBar;
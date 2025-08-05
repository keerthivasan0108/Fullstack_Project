import React from 'react';
import {Link} from 'react-router-dom';
import '../styles/style.css';



function NavBar(){
    return(
        <div className='navbar'>
            <nav>
                <h1 className='title'>To-Do List</h1>
                <div>
                    <Link className='/'to='/'>Home</Link>
                    <Link className='/about' to='/about'>About</Link>
                </div>
            </nav>
        </div>

    )
}

export default NavBar
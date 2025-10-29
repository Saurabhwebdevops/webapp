import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import Form from './Form';

export const Header = ({ logo }) => {
    const listItems = [
        { name: 'Home', path: '/' },
        { name: 'About us', path: '/about' },
        { name: 'Who we are', path: '/who-we-are' },
        { name: 'Contact us', path: '/contact' }
    ];
    const[show,setShow]=useState('');
    return (
        <div className='navbar-container'>
            <div className='logo-area'>
                <img src={logo} alt="website-logo" width={200} />
            </div>
            <div className='navbar-menu-item'>
                <ul className="menu-list">
                    {listItems.map((item, key) => (
                        <li key={key}>
                            <Link to={item.path}>{item.name}</Link>
                        </li>
                    ))}
                    <button className='enquiry--btn' onClick={(e) => {
                        setShow('flex');
                    }}>Enquiry Now</button>
                </ul>
 
            </div>
            <Form visible={show} set={()=>{setShow('none')}}/>

        </div>
    )
}

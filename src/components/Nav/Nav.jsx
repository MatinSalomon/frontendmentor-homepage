import { useState } from 'react'
import logo from '../../assets/images/logo.svg'
import { ItemNav } from '../ItemNav/ItemNav'
import './Nav.css'

const Nav = () => {
    const [isOpen, setIsOpen] = useState(false);
    const toggleMenu = () => setIsOpen(!isOpen)

    return (
        <nav className='navbar'>
            <img src={logo} alt="logo" />

            <span
                className={`hamburger-icon ${isOpen ? 'open' : 'close'}`} 
                onClick={toggleMenu}
                aria-expanded={isOpen}
            >
            </span>

            <ul className={`menu ${isOpen ? 'open' : ''}`}>
                <ItemNav redirect={'#home'} onClick={toggleMenu}>Home</ItemNav>
                <ItemNav redirect={'#new'} onClick={toggleMenu}>New</ItemNav>
                <ItemNav redirect={'#popular'} onClick={toggleMenu}>Popular</ItemNav>
                <ItemNav redirect={'#trending'} onClick={toggleMenu}>Trending</ItemNav>
                <ItemNav redirect={'#categories'} onClick={toggleMenu}>Categories</ItemNav>
            </ul>
        </nav>
    )
}

export {Nav};
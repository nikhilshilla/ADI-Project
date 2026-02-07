import React from 'react'
import { Link } from 'react-router-dom'
import './Heronav.css' // Reusing existing styles

function Navigation() {
    return (
        <div className="navbar">
            <Link to="/" className="home"><i className="fa-regular fa-house"></i></Link>
            <Link to="/about">About</Link>
            <Link to="/eiacp">EIACP Network</Link>
            <Link to="/programme">Programme Components</Link>
            <Link to="/kids-corner">Kids Corner</Link>
            <Link to="/notifications">Notifications</Link>
        </div>
    )
}

export default Navigation

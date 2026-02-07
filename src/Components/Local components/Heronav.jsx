import React from 'react'
import { Link } from 'react-router-dom'
import './Heronav.css'

function Heronav() {
  return (
    <>
      {/* NAVBAR */}
      <div className="navbar">
        <Link to="/" className="home"><i className="fa-regular fa-house"></i></Link>
        <Link to="/about">About</Link>
        <Link to="/eiacp">EIACP Network</Link>
        <Link to="/programme">Programme Components</Link>
        <Link to="/kids-corner">Kids Corner</Link>
        <Link to="/notifications">Notifications</Link>
      </div>

      {/* MAIN */}
      <div className="main">
        <div className="content">
          {/* LEFT IMAGE */}
          <div className="left-image">
            <span className="arrow left"><i className="fa-solid fa-angle-left"></i></span>
            <img
              src="https://static.toiimg.com/thumb/msid-100737845,width-1280,height-720,resizemode-4/100737845.jpg"
              alt="Event"
            />
            <span className="arrow right"><i className="fa-solid fa-angle-right"></i></span>
          </div>

          {/* RIGHT MAP */}
          <div className="right-map">
            <img
              src="https://i.pinimg.com/736x/40/3d/68/403d68274e54728b7f780509d4957b16.jpg"
              alt="India Map"
            />
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bottom-bar">
        <span className="best">BEST PRACTICES</span>
        <span>
          UPCOMING EVENTS <span className="new">NEW</span>
        </span>
        <span>World Water Congress Exhibition. Africa Water Sanitation Systems Leadership Symposium 2026, Kigali</span>
        <span className="view">VIEW ALL</span>
      </div>
    </>
  )
}

export default Heronav
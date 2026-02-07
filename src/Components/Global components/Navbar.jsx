import React from 'react'
import  './Navbar.css'
function Navbar() {
  return (
    <>
    
    
<div className="topbar">
      
      {/* left */}
      <div className="topbar-left">
        <span className="hindi">भारत सरकार</span>
        <span className="divider"></span>
        <span className="english">GOVERNMENT OF INDIA</span>
      </div>

      {/* right */}
      <div className="topbar-right">

        {/* color dot */}
        <div className="color-dots">
          <span className="dot green"></span>
          <span className="dot orange"></span>
          <span className="dot lightblue"></span>
          <span className="dot blue"></span>
          <span className="dot yellow"></span>
        </div>

        {/* SKIP */}
        <a href="#main" className="skip">
          Skip to main content
        </a>

        {/* icons */}
        <div className="icons">
          <span className="icon">Tt</span>
          <span className="icon"><i class="fa-solid fa-wheelchair-move"></i></span>
          <span className="icon"><i class="fa-solid fa-code-branch"></i></span>
          <span className="icon"><i class="fa-light fa-magnifying-glass"></i></span>
        </div>

        {/* languages */}
        <select>
          <option>Select Language</option>
          <option>English</option>
          <option>Hindi</option>
        </select>

        <select>
          <option>Select Language</option>
          <option>English</option>
          <option>Hindi</option>
        </select>

      </div>
    </div>


{/* Header */}
    
     <header className="main-header">
      <div className="left-logos">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
          alt="Government of India Logo"
        />
        <img
          src="https://www.shutterstock.com/image-vector/power-nature-vector-logo-design-260nw-2416404397.jpg"
          alt="MoEFCC Logo"
        />
      </div>

      <div className="center-text">
        <h1>Digital Resource Centre (DRC)</h1>
        <p>
          Environmental Information Awareness Capacity Building and Livelihood Programme 
          (EIACP)
        </p>
        <p>Ministry of Environment, Forest & Climate Change (MoEF&amp;CC)</p>
        <p>Government of India</p>
      </div>

      <div className="right-logos">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVxfsA4uPvp_wIGzvqSSa3cSK46hFEQ5hi0w&s"
          alt="Right Logo 1"
        />
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhZFRGgfIE2VKMCz9FhwD52AI4qN7HpZZsCg&s"
          alt="Right Logo 2"
        />
      </div>
    </header> 
  



    
    </>
  )
}

export default Navbar
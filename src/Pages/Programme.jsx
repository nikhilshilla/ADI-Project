import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../Components/Global components/Navbar'
import Navigation from '../Components/Local components/Navigation'
import './Programme.css'

function Programme() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  const programs = [
    {
      title: "KNOWLEDGE PRODUCTS",
      desc: "Publications, newsletters, and other resources."
    },
    {
      title: "AWARENESS & OUTREACH",
      desc: "Campaigns and activities to spread environmental awareness."
    },
    {
      title: "CAPACITY BUILDING",
      desc: "Training programs and skill development initiatives."
    },
    {
      title: "GSDP",
      desc: "Green Skill Development Programme for sustainable livelihoods."
    },
    {
      title: "LIFESTYLE FOR ENVIRONMENT",
      desc: "Promoting eco-friendly lifestyles and practices."
    }
  ];

  return (
    <>
      <Navbar />
      <Navigation />

      <div className="programme-container">
        <div className="programme-header-section">
          <h1>Programme Components</h1>
          <button onClick={handleBack} className="back-btn">
            <i className="fa-solid fa-arrow-left"></i> Back
          </button>
        </div>

        <div className="cards-grid">
          {programs.map((item, index) => (
            <div className="programme-card" key={index}>
              <div className="card-content">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <span className="read-more">READ MORE</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default Programme
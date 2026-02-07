import React from 'react'
import './update.css'
function update() {
  return (
   <>
   <div className="minister-wrapper">

  {/* Card 1 */}
  <div className="minister-card">
    <div className="minister-img">
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfsuYCqzjwaSrgEAYW6PAmy-9EbpjtUKm42g&s"
        alt="Shri Bhupendra Yadav"
      />
    </div>

    <div className="minister-content">
      <h3>Hon'ble Minister</h3>
      <h4>Shri Bhupendra Yadav</h4>

      <p>Hon’ble Minister for Environment, Forest & Climate Change</p>

      <div className="social">
        <span>Social Media:</span>
        <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
        <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
        <a href="#"><i className="fa-brands fa-instagram"></i></a>
      </div>
    </div>
  </div>

  {/* Card 2 */}
  <div className="minister-card">
    <div className="minister-img">
      <img
        src="https://pbs.twimg.com/profile_images/1979516000514019328/qO8A0Nb7_400x400.jpg"
        alt="Shri Kirti Vardhan Singh"
      />
    </div>

    <div className="minister-content">
      <h3>Hon'ble Minister</h3>
      <h4>Shri Kirti Vardhan Singh</h4>

      <p>Hon’ble Minister of State</p>

      <div className="social">
        <span>Social Media:</span>
        <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
        <a href="#"><i className="fa-brands fa-x-twitter"></i></a>
        <a href="#"><i className="fa-brands fa-instagram"></i></a>
      </div>
    </div>
  </div>

</div>



{/* ++++++++++++++++++++++++++++++++++++++++++ */}

<section className="info-wrapper">

  {/* Latest Updates */}
  <div className="latest-updates">
    <h2>Latest Updates</h2>

    <div className="scroll-container">
      <ul className="scroll-list">
        <li>SEMINAR ON SACRED GROVES OF SOUTH INDIA - December 20, 2025</li>
        <li>Workshop on Environment and Climate Change Initiatives in Tamil Nadu</li>
        <li>World Wetlands Day Awareness Programme</li>
        <li>SAMBHAV Campaign Promoting Awareness to Say No to Single-Use Plastic</li>
        <li>Week 1 Activities</li>
        <li>Kerala Science Congress 2026</li>
        <li>TERI EIACP showcased its information products at the Technology and Innovation Conclave 2.0</li>
        <li>2nd Batch Capacity Building Training Programme on sustainable products from waste fabric, Jaipur</li>
        <li>Workshop on Towards a Just Transition Clean Energy for a Sustainable Future</li>
        <li>Odisha to host 3-day fish livestock farmers conclave in Bhubaneswar from January 21</li>
      </ul>
    </div>

    <a href="#" className="view-more-btn">View More</a>
  </div>

  {/* Environmental Days / Events */}
  <div className="calendar-container">

    <div className="calendar-title">
      Environmental Days/Events (February, 2026)
    </div>

    <div className="calendar-grid">

      {/* HEADERS */}
      <div className="day-header">Sunday</div>
      <div className="day-header">Monday</div>
      <div className="day-header">Tuesday</div>
      <div className="day-header">Wednesday</div>
      <div className="day-header">Thursday</div>
      <div className="day-header">Friday</div>
      <div className="day-header">Saturday</div>

      {/* WEEK 1 */}
      <div className="day-cell">
        <span className="count">9</span>
        <span className="date red">1</span>
        <div className="dots">
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
        </div>
      </div>

      <div className="day-cell active">
        <span className="count">15</span>
        <span className="date">2</span>
        <div className="dots">
          <span className="dot green"></span>
          <span className="dot green"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
        </div>
      </div>

      <div className="day-cell">
        <span className="count">8</span>
        <span className="date">3</span>
        <div className="dots">
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
        </div>
      </div>

      <div className="day-cell">
        <span className="count">9</span>
        <span className="date">4</span>
        <div className="dots">
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
        </div>
      </div>

      <div className="day-cell">
        <span className="count">9</span>
        <span className="date">5</span>
        <div className="dots">
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
        </div>
      </div>

      <div className="day-cell">
        <span className="count">6</span>
        <span className="date">6</span>
        <div className="dots">
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
        </div>
      </div>

      <div className="day-cell">
        <span className="count">7</span>
        <span className="date red">7</span>
        <div className="dots">
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
          <span className="dot blue"></span>
        </div>
      </div>

      {/* WEEK 2 */}
      <div className="day-cell"><span className="count">5</span><span className="date red">8</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">5</span><span className="date">9</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">5</span><span className="date">10</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">6</span><span className="date">11</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">5</span><span className="date">12</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">6</span><span className="date">13</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">8</span><span className="date red">14</span><div className="dots"><span className="dot green"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>

      {/* WEEK 3 */}
      <div className="day-cell"><span className="count">7</span><span className="date red">15</span><div className="dots"><span className="dot green"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">5</span><span className="date">16</span><div className="dots"><span className="dot green"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">5</span><span className="date">17</span><div className="dots"><span className="dot green"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">4</span><span className="date">18</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">4</span><span className="date">19</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">4</span><span className="date">20</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">4</span><span className="date red">21</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>

      {/* WEEK 4 */}
      <div className="day-cell"><span className="count">4</span><span className="date red">22</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">4</span><span className="date">23</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">4</span><span className="date">24</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">5</span><span className="date">25</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">5</span><span className="date">26</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">5</span><span className="date">27</span><div className="dots"><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>
      <div className="day-cell"><span className="count">5</span><span className="date red">28</span><div className="dots"><span className="dot green"></span><span className="dot blue"></span><span className="dot blue"></span><span className="dot blue"></span></div></div>

    </div>

    {/* BUTTONS */}
    <div className="calendar-buttons">
      <button>Previous</button>
      <button className="today-btn">Today</button>
      <button>Next</button>
    </div>

  </div>
</section>

   
   </>
  )
}

export default update
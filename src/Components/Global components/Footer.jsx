import React from 'react'
import  './Footer.css'
function Footer() {
  return (
   <>
   
<div className="footer-logos-slider">
      <div className="slider-track">

        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzLe2-_01D1mF5I6dWNyUsUi1tbKuCMJOwzw&s" alt="Partner logo" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeiYL8dnSQZExuB8Xq8X57FaZyeErqQLWj4Q&s" alt="Partner logo" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7BoUAOcCMoFWAY8dkI-wjcj7yys23qRZqGQ&s" alt="Partner logo" />

        {/* repeated images */}

        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzLe2-_01D1mF5I6dWNyUsUi1tbKuCMJOwzw&s" alt="Partner logo" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeiYL8dnSQZExuB8Xq8X57FaZyeErqQLWj4Q&s" alt="Partner logo" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7BoUAOcCMoFWAY8dkI-wjcj7yys23qRZqGQ&s" alt="Partner logo" />

        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7BoUAOcCMoFWAY8dkI-wjcj7yys23qRZqGQ&s" alt="Partner logo" />

        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7BoUAOcCMoFWAY8dkI-wjcj7yys23qRZqGQ&s" alt="Partner logo" />


       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7BoUAOcCMoFWAY8dkI-wjcj7yys23qRZqGQ&s" alt="Partner logo" />


       <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeiYL8dnSQZExuB8Xq8X57FaZyeErqQLWj4Q&s" alt="Partner logo" />



      </div>
    </div>


{/* ++++++++++++++++++++++++++++++++++ */}


   {/* FOOTER START */}

  <footer className="footer">
      {/* FOOTER LINKS */}
      <div className="footer-links">
        <div className="container">
          <ul>
            <li><a href="#">Frequently Ask Question (FAQs)</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Hyperlinking Policy</a></li>
            <li><a href="#">National Portal of India</a></li>
          </ul>

          <ul>
            <li><a href="#">Feedback</a></li>
            <li><a href="#">Disclaimer</a></li>
            <li><a href="#">Open Government Data Platform</a></li>
          </ul>

          <ul>
            <li><a href="#">Help</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Public Grievance</a></li>
          </ul>

          <ul>
            <li><a href="#">Copyright Policy</a></li>
            <li><a href="#">Terms and Conditions</a></li>
            <li><a href="#">SiteMap</a></li>
          </ul>
        </div>
      </div>

      {/* FOOTER INFO */}
      
      <div className="footer-info">
        <div className="container">
          <div className="footer-left">
            <div><strong>Total Visitor Count :</strong> 6953</div>
            <div><strong>Last Updated on :</strong> 01-02-2026</div>

            <div className="social-icons">
              Follow Us:<br></br>
              <span><i class="fa-brands fa-facebook"></i></span>    
              <span><i class="fa-brands fa-instagram"></i></span>
              <span><i class="fa-brands fa-youtube"></i></span>
              <span><i class="fa-brands fa-x-twitter"></i></span>
            </div>
          </div>

          <div className="footer-center">
            Website Content Owned by <a href="#">Ministry of Environment, Forest And Climate Change</a><br />
            Designed, Developed and Hosted by<br />
            Environmental Information Awareness Capacity Building and Livelihood Programme (EIACP)<br />
            <a href="#">National Informatics Centre (NIC)</a><br />
            Government of India
          </div>

          <div className="footer-right">
            <iframe
              src="https://maps.google.com/maps?q=jor%20bagh%20new%20delhi&t=&z=13&ie=UTF8&iwloc=&output=embed"
              title="My map"
            />
          </div>
        </div>
      </div>
    </footer>
   
   
   </>
  )
}

export default Footer
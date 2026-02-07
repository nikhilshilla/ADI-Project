import React from 'react'
import './Post.css'
function Post() {
  return (
    <>
    
    <section className="social-wrapper">
  <div className="social-row">

    {/* X / TWITTER */}
    <div className="social-card twitter">
      <div className="platform">
        <i className="fa-brands fa-x-twitter"></i>
      </div>

      <div className="header">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVxfsA4uPvp_wIGzvqSSa3cSK46hFEQ5hi0w&s" />
        <div>
          <div className="title">EIACP</div>
          <div className="sub">@EIACPIndia · Follow</div>
        </div>
      </div>

      <div className="text">
        CSIR-IICT EIACP PC RP conducted Mission LiFE awareness program for BSc & MSc students and staff of SRR & CVR Govt degree college, Vijayawada...
      </div>

      <div className="media">
        <img src="https://static.pib.gov.in/WriteReadData/userfiles/image/image004X025.jpg" />
      </div>

      <div className="footer1">
        10:29 AM · Aug 20, 2025
      </div>
    </div>

    {/* INSTAGRAM */}
    <div className="social-card instagram">
      <div className="platform">
        <i className="fa-brands fa-instagram"></i>
      </div>

      <div className="header">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVxfsA4uPvp_wIGzvqSSa3cSK46hFEQ5hi0w&s" />
        <div>
          <div className="title">eiacpindia</div>
          <div className="sub">175 followers</div>
        </div>
      </div>

      <div className="media">
        <img src="https://fri.icfre.gov.in/wp-content/uploads/2025/03/Picture3-2.jpg" />
      </div>

      <div className="insta-actions">
        <i className="fa-sharp fa-thin fa-heart"></i>
        <i className="fa-regular fa-message"></i>
        <i className="fa-light fa-share"></i>
      </div>

      <div className="insta-likes">
        <strong>17 likes</strong>
      </div>

      <div className="footer1">
        Add a comment...
      </div>
    </div>

    {/* FACEBOOK */}
    <div className="social-card facebook">
      <div className="header">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVxfsA4uPvp_wIGzvqSSa3cSK46hFEQ5hi0w&s" />
        <div>
          <div className="title">
            Environmental Information, Awareness, Capacity Building And Livelihood Programme
          </div>
          <div className="sub">Ministry of Environment</div>
        </div>
      </div>

      <div className="content-scroll">
        <div className="text">
          <strong>Capacity Building Programme on ECOCRAFT</strong><br /><br />
          Centre for Environmental Studies under Environmental Education Programme (EEP) successfully organized a Capacity Building Programme...
          <img
            src="https://pbs.twimg.com/media/G_hqiiDa4AAp_g4.jpg"
            className="small"
          />
          <br /><br />
          EcoArtistry: Best out of Fabric Waste Competition Mizoram Pollution Control Board.
        </div>
      </div>

      <div className="footer1">
        May 29, 2025
      </div>
    </div>

  </div>
</section>
    
    
    </>
  )
}

export default Post
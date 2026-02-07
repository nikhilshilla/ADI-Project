import React from 'react'
import './Imgvd.css'
function Imgvd() {
  return (
    <>
    
   <section className="gallery-wrapper">
  <div className="gallery-inner">

    {/* IMAGE GALLERY */}
    <div className="image-gallery">
      <h2 className="gallery-title">Image Gallery</h2>

      <div className="image-grid">
        <div className="image-card"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQPlaVcngCghIN_4I4D5vrPpXCfLf7fFf_ig&s" /></div>
        <div className="image-card"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVyLsK1WHwhwbVkMvTn_0104woyXlm34mJtQ&s" /></div>
        <div className="image-card"><img src="https://ichef.bbci.co.uk/news/480/cpsprodpb/12B2A/production/_122568567_whatsappimage2022-01-05at3.34.19pm-1.jpg.webp" /></div>
        <div className="image-card"><img src="https://www.hindustantimes.com/ht-img/img/2026/02/01/400x225/ballan_new_1769944235262_1769944246821.png" /></div>
        <div className="image-card"><img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwCBLJtI112jX_wjn2effjvDb48FhbMbNLMA&s" /></div>
        <div className="image-card"><img src="https://publish.tribuneindia.com/wp-content/uploads/2026/02/WhatsApp-Image-2026-02-01-at-4.33.54-PM.jpeg" /></div>
        <div className="image-card"><img src="https://www.tribuneindia.com/sortd-service/imaginary/v22-01/jpg/large/high?url=dGhldHJpYnVuZS1zb3J0ZC1wcm8tcHJvZC1zb3J0ZC9tZWRpYWM0YWMzMjgwLWZlOWYtMTFmMC05ZTU3LWE1YjYwZTQ0ZTg4ZS5qcGc=" /></div>
        <div className="image-card"><img src="https://static.toiimg.com/thumb/msid-89577255,width-400,resizemode-4/89577255.jpg" /></div>
        <div className="image-card"><img src="https://www.hindustantimes.com/ht-img/img/2026/01/31/400x225/The-PM-s-visit-comes-shortly-after-the-Union-gover_1769886880668.jpg" /></div>
      </div>

      <div className="view-more">
        <a href="#">View More</a>
      </div>
    </div>

    {/* VIDEO GALLERY */}
    <div class="video-gallery">
      <h2 class="gallery-title">Video Gallery</h2>

      <div class="video-grid">
        <div class="video-card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEYEI5nU2R_FOfpmEBKHJW7TXrT7PKTdmtAw&s"></img>
          <div class="video-overlay"><span><i class="fa-solid fa-play"></i></span></div>
        </div>

        <div class="video-card">
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRx8t9Ede7p9AmK5bTcr7YP1kGpM0Zyt6lTHQ&s"></img>
          <div class="video-overlay"><span><i class="fa-solid fa-play"></i></span></div>
        </div>

        <div class="video-card">
          <img src="https://t3.ftcdn.net/jpg/03/17/65/24/360_F_317652417_xg6LyI6Xr9lwdxSib4WDkdSKThVxIaz5.jpg"></img>
          <div class="video-overlay"><span><i class="fa-solid fa-play"></i></span></div>
        </div>

        <div class="video-card">
          <img src="https://teentrust.ng/wp-content/uploads/2025/06/Health_benefits_clean_environment.jpg"></img>
          <div class="video-overlay"><span><i class="fa-solid fa-play"></i></span></div>
        </div>
      </div>

      <div class="view-more">
        <a href="#">View More</a>
      </div>
    </div>

  </div>
</section>

    
    
    
    </>
  )
}

export default Imgvd
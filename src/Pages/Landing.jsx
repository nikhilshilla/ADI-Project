import React from "react";
import Navbar from "../Components/Global components/Navbar";
import Footer from "../Components/Global components/Footer";
import Heronav from "../Components/Local components/Heronav";
import Imgvd from "../Components/Local components/Imgvd";
import Post from "../Components/Local components/Post";
import Update from "../Components/Local components/update";
import Book from "../Components/Local components/Book";
function Landing() {
  return (
    <>
      <Navbar></Navbar>
      <Heronav></Heronav>
      <Update></Update>
      <Post></Post>
      <Book></Book>
      <Imgvd></Imgvd>
      <Footer></Footer>

    </>
  );
}

export default Landing;

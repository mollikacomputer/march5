import React, { Component } from "react";
import ReactDOM from "react-dom";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from "react-responsive-carousel";
import bannerImage1 from "../../assets/banner/banner1.png";
import bannerImage2 from "../../assets/banner/banner2.png";
import bannerImage3 from "../../assets/banner/banner3.png";
const Banner = () => {
  return (
    <Carousel>
      <div>
        <img src={bannerImage1} />
        <p className="legend">Mollika</p>
      </div>
      <div>
        <img src={bannerImage2} />
        <p className="legend">Orgho</p>
      </div>
      <div>
        <img src={bannerImage3} />
        <p className="legend">Mandal group</p>
      </div>
    </Carousel>
  );
};

export default Banner;

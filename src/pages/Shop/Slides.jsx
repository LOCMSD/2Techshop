import React from 'react'

import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import './Shop.css'
import Pagination from "./Pagination";
const banners = [
  {
    img: '/src/assets/homeBanner/1.png'
  },
  {
    img: '/src/assets/homeBanner/2.png'
  },
  {
    img: '/src/assets/homeBanner/3.png'
  },
  {
    img: '/src/assets/homeBanner/4.png'
  },
  {
    img: '/src/assets/homeBanner/5.png'
  },
  {
    img: '/src/assets/homeBanner/6.png'
  },
]

const Slides = () => {
  return (
    <div>
      <Swiper
        slidesPerView={2}
        spaceBetween={30}

        modules={[Pagination]}
        className="mySwiper"
        style={{padding:'0px'}}
      >
        {banners.map((banner, i) => (
          <SwiperSlide key={i}>
            <Link to='/blog/1'>
              <img style={{borderRadius: '10px'}} src={banner.img} alt="" />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Slides
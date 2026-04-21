import React from 'react'

import { Link } from 'react-router-dom'

const links = [
    {
      url: '/blog/7',
      img: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Banner/67/c9/67c9135c56e8ec31b01a56acb275f645.jpg',
    },
    {
      url: '/blog/8',
      img: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Banner/7c/cc/7ccccf6211508f479ea0a701e12eb03f.png',
    },
    {
      url: '/blog/9',
      img: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Banner/ca/9a/ca9af0bf96475bce9fff015742f2b2b4.png',
    },
    {
      url: '/blog/1',
      img: 'https://cdnv2.tgdd.vn/mwg-static/dmx/Banner/e5/fb/e5fbd8f8e7184f9890b748a3225f8773.png',
    }
  ]

const Sales = () => {
  return (
    <div>
        <div className="container">
              <div className="section-header text-center">
                  <span className="subtitle" style={{fontSize:'30px'}}>Giao hàng ưu đãi</span>
              </div>
              <div className="section-wrapper">
                  <div className="row justify-content-center row-cols-lg-4 row-cols-2">

                    {links.map((link, i) => (
                        <div className="col" key={i}>
                            <Link to={link.url}>
                                <img src={link.img} alt="" />
                            </Link>
                        </div>
                    ))}

                  </div>
              </div>
            </div>
    </div>
  )
}

export default Sales
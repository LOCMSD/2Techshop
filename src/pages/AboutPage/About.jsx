import React from 'react'
import PageHeader from '../../components/PageHeader';
const subTitle = "Về thương hiệu";
const title = "Dịch vụ chất lượng tốt và kinh nghiệm tốt hơn";
const desc = "Cung cấp quyền truy cập đặc biệt cho người dùng đa chức năng trong khi quy trình minh bạch một số khuyến khích các chức năng hiệu quả thay vì kiến ​​trúc sư có thể mở rộng truyền đạt các dịch vụ tận dụng và đa nền tảng.";

const year = "30+";
const expareance = "Years Of Experiences";

const aboutList = [
    {
        imgUrl: '/src/assets/images/about/icon/01.jpg',
        imgAlt: 'about icon rajibraj91 rajibraj',
        title: 'Phản hồi nhanh chóng',
        desc: 'Cung cấp đặc biệt quyền truy cập cho người dùng đa chức năng trong khi truyền đạt các dịch vụ tận dụng',
    },
    {
        imgUrl: '/src/assets/images/about/icon/02.jpg',
        imgAlt: 'about icon rajibraj91 rajibraj',
        title: 'Đảm bảo chất lượng',
        desc: 'Cung cấp đặc biệt quyền truy cập cho người dùng đa chức năng trong khi truyền đạt các dịch vụ tận dụng',
    },
    {
        imgUrl: '/src/assets/images/about/icon/03.jpg',
        imgAlt: 'about icon rajibraj91 rajibraj',
        title: 'Lắng nghe nhu cầu',
        desc: 'Cung cấp đặc biệt quyền truy cập cho người dùng đa chức năng trong khi truyền đạt các dịch vụ tận dụng',
    },
]

const About = () => {
  return (
    <div>
        <PageHeader title={'Về thương hiệu'} curPage={'About'} />
        <div className="about-section style-3 padding-tb section-bg">
                <div className="container">
                    <div className="row justify-content-center row-cols-xl-2 row-cols-1 align-items-center">
                        <div className="col">
                            <div className="about-left">
                                <div className="about-thumb">
                                    <img src="/src/assets/images/about/a1.svg" alt="about" />
                                </div>
                                <div className="abs-thumb">
                                    <img src="/src/assets/images/about/a2.svg" alt="about" />
                                </div>
                                <div className="about-left-content">
                                    <h3>{year}</h3>
                                    <p>{expareance}</p>
                                </div>
                            </div>
                        </div>
                        <div className="col">
                            <div className="about-right">
                                <div className="section-header">
                                    <span className="subtitle">{subTitle}</span>
                                    <h2 className="title">{title}</h2>
                                    <p>{desc}</p>
                                </div>
                                <div className="section-wrapper">
                                    <ul className="lab-ul">
                                        {aboutList.map((val, i) => (
                                            <li key={i}>
                                                <div className="sr-left">
                                                    <img src={`${val.imgUrl}`} alt={`${val.imgAlt}`} />
                                                </div>
                                                <div className="sr-right">
                                                    <h5>{val.title}</h5>
                                                    <p>{val.desc}</p>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default About
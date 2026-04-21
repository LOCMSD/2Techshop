
import CountUp from 'react-countup';
import { Link } from "react-router-dom";

const subTitle = "Why us?";
const title = 'BECOME A COMSUMER'
const desc = "Take your any device with our app. Just download & install & start to buy";
const btnText = "Join now";

const countList = [
    {
        iconName: 'icofont-users-alt-4',
        count: '126000',
        text: 'Consumers',
    },
    {
        iconName: 'icofont-graduate-alt',
        count: '30',
        text: 'Specially Engineered',
    },
    {
        iconName: 'icofont-notification',
        count: '100',
        text: 'Rewards and GitCards',
    },
]

const AboutUs = () => {
  return (
    <div className="instructor-section style-2 padding-tb section-bg-ash">
    <div className="container">
        <div className="section-wrapper">
            <div className="row g-4 justify-content-center row-cols-1 row-cols-md-2 row-cols-xl-3 align-items-center">
                <div className="col">
                    {countList.map((val, i) => (
                        <div className="count-item" key={i}>
                            <div className="count-inner">
                                <div className="count-icon">
                                    <i className={val.iconName}></i>
                                </div>
                                <div className="count-content">
                                    <h2><span className="count"><CountUp end={val.count} /></span><span>+</span></h2>
                                    <p>{val.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="col">
                    <div className="instructor-content">
                        <h4 className="subtitle">{subTitle}</h4>
                        <h1 className="title">{title}</h1>
                        <p>{desc}</p>
                        <Link to="/sign-up" className="lab-btn"><span>{btnText}</span></Link>
                    </div>
                </div>
                <div className="col">
                    <div className="instructor-thumb">
                        <img src="" alt="" />
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}

export default AboutUs
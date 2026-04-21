
import { Link } from "react-router-dom";

const subTitle = "Chọn bất kì sản phẩm nào";
const title = "Sắm mọi thứ";
const btnText = "Bắt đầu ngay";

const categoryList = [
    {
        imgUrl: 'src/assets/images/category/01.webp',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Devon Receiver',
    },
    {
        imgUrl: 'src/assets/images/category/02.webp',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Smart TV',
    },
    {
        imgUrl: 'src/assets/images/category/r.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Radio',
    },
    {
        imgUrl: 'src/assets/images/category/04.webp',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Headphones  ',
    },
    {
        imgUrl: 'src/assets/images/category/sony.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Play station',
    },
    {
        imgUrl: 'src/assets/images/category/06.webp',
        imgAlt: 'category rajibraj91 rajibraj',
        iconName: 'icofont-brand-windows',
        title: 'Home Decor',
    },
]

const HomeCategory = () => {
  return (
    <div className="category-section style-4 mt-5" style={{marginBottom:'40px'}}>
    <div className="container">
        <div className="section-header text-center">
            <span className="subtitle">{subTitle}</span>
            <h2 className="title">{title}</h2>
        </div>
        <div className="section-wrapper">
            <div className="row g-4 justify-content-center row-cols-md-3 row-cols-sm-2 row-cols-1">
                {categoryList.map((val, i) => (
                    <div className="col" key={i}>
                        <Link to="/shop" className="category-item">
                            <div className="category-inner">
                                <div className="category-thumb">
                                    <img src={`${val.imgUrl}`} alt={`${val.imgAlt}`} style={{width:'400px'}}/>
                                </div>
                                <div className="category-content">
                                    <div className="cate-icon">
                                        <i className={`${val.iconName}`}></i>
                                    </div>
                                    <h6>{val.title}</h6>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
            <div className="text-center mt-5">
                <Link to="/shop" className="lab-btn"><span>{btnText}</span></Link>
            </div>
        </div>
    </div>
</div>
  )
}

export default HomeCategory
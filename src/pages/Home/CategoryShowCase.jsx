import { useState } from "react";
import { Link } from "react-router-dom";
import Rating from "../../components/Sidebar/rating";


const ProductData = [
    {
        id: "wm-1",
        cate: "Washing machine",
        name: "Máy giặt Toshiba Inverter 10 kg TW-(MG)",
        seller: "TectShop",
        price: 699,
        stock: 6,
        ratings: 4,
        ratingsCount: 4,
        img: "/src/assets/categories/washingmachine/1.jpg",
        shipping: 1,
        quantity: 0,
        description: "Máy giặt Toshiba Inverter 10 kg TW-(MG) thuộc kiểu máy giặt lồng đứng cùng với bảng điều khiển nằm ở phía trước quen thuộc, chất liệu vỏ máy được làm bằng kim loại sơn tĩnh điện bền bỉ. "
    },
    {
        id: "ic-4",
        cate: "Induction Cooker",
        name: "Bếp từ AVA MD-DC01",
        seller: "Sharp",
        price: 80,
        stock: 15,
        ratings: 5,
        ratingsCount: 35,
        img: "/src/assets/categories/InductionCooker/4.jpg",
        shipping: 22,
        quantity: 0,
        description: "A versatile induction cooker with modern features for everyday cooking."
    },
    {
        id: "wm-3",
        cate: "Washing machine",
        name: "Máy giặt Casper Inverter 9.5 kg WF-95VG5",
        seller: "TechShop",
        price: 489,
        stock: 6,
        ratings: 4,
        ratingsCount: 4,
        img: "/src/assets/categories/washingmachine/3.jpg",
        shipping: 1,
        quantity: 0,
        description: "a"
    },
    {
        id: "wm-4",
        cate: "Washing machine",
        name: "Máy giặt Samsung Inverter 12 kg",
        seller: "TechShop",
        price: 449,
        stock: 6,
        ratings: 4,
        ratingsCount: 4,
        img: "/src/assets/categories/washingmachine/4.jpg",
        shipping: 1,
        quantity: 0,
        description: "a"
    },
    {
        id: "lp-3",
        cate: "Speaker",
        name: "Loa Epson EcoTank L1250 Wifi",
        seller: "ZeroWater",
        price: 100,
        stock: 18,
        ratings: 4,
        ratingsCount: 22,
        img: "/src/assets/categories/loadspeaker/3.jpg",
        shipping: 18,
        quantity: 0,
        description: "Achieve crystal-clear water with advanced filtration technology."
    },
    {
        id: "wp-3",
        cate: "Water Purifier",
        name: "Crystal Clear Filter",
        seller: "ZeroWater",
        price: 100,
        stock: 18,
        ratings: 4,
        ratingsCount: 22,
        img: "/src/assets/categories/WaterPurifier/3.jpg",
        shipping: 18,
        quantity: 0,
        description: "Achieve crystal-clear water with advanced filtration technology."
    },
    {
        id: "rc-3",
        cate: "Rice Cooker",
        name: "Eco Rice Machine",
        seller: "Toshiba",
        price: 30,
        stock: 20,
        ratings: 3,
        ratingsCount: 12,
        img: "/src/assets/categories/Ricecooker/3.jpg",
        shipping: 10,
        quantity: 0,
        description: "Eco-friendly rice cooker with energy-saving features."
    },
    {
        id: "ac-13",
        cate: "Air Conditioner",
        name: "Super Clean Filter",
        seller: "Brita",
        price: 85,
        stock: 14,
        ratings: 3,
        ratingsCount: 25,
        img: "/src/assets/categories/AirConditioner/4.jpg",
        shipping: 17,
        quantity: 0,
        description: "Efficient water filter for removing impurities and odors."
    }
]

const CategoryShowCase = () => {
    const [items, setItems] = useState(ProductData);
    const filterItem = (categItem) => {
        const updateItems = ProductData.filter((curElem) => {
            return curElem.cate === categItem;
        });
        setItems(updateItems);
    }
  return (
    <div className="course-section style-3 " style={{paddingBottom:'30px'}}>
    <div className="course-shape one"><img src="/src/assets/images/shape-img/icon/01.png" alt="education" /></div>
    <div className="course-shape two"><img src="/src/assets/images/shape-img/icon/02.png" alt="education" /></div>
    <div className="container">

        {/* section header */}
        <div className="section-header">
            <div className="course-filter-group">
                <ul className="lab-ul">
                    <li style={{fontSize:'30px', color:'red',fontWeight:'bolder', display:'flex', alignItems:'center'}} onClick={() => setItems(ProductData) }>All</li>
                    <li onClick={() => filterItem('Washing machine') }>
                        <img style={{width:'150px'}} src="https://cdnv2.tgdd.vn/mwg-static/common/Campaign/a2/e9/a2e96842d59456f897836eea3d43eaee.png" alt="" />
                    </li>
                    <li style={{width:'150px'}} onClick={() => filterItem('Rice Cooker') }>
                        <img src="https://cdnv2.tgdd.vn/mwg-static/common/Campaign/02/17/02171071cfbe3a1e4af394052ca85d11.png" alt="" />
                    </li>
                    <li style={{width:'150px'}} onClick={() => filterItem('Air Conditioner') }>
                        <img src="https://cdnv2.tgdd.vn/mwg-static/common/Campaign/e2/b2/e2b2d41a6bebd7f9930b91d83be04772.png" alt="" />
                    </li>
                    <li style={{width:'150px'}} onClick={() => filterItem('Water Purifier') }>
                        <img src="https://cdnv2.tgdd.vn/mwg-static/common/Campaign/6d/f3/6df31845e53d60a3053d0bfc5ad28b5c.png" alt="" />
                    </li>
                </ul>
            </div>
        </div>

        {/* section body */}
        <div className="section-wrapper">
            <div className="row g-4 justify-content-center row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-1 course-filter">
                { items.map((elem) => {
                    const { id, cate, img, seller, price, name } = elem;
                    return (
                        <div className="col" key={id}>
                            <div className="course-item style-4">
                                <div className="course-inner">
                                    <div className="course-thumb" >
                                        <Link to={`/shop/${id}`}>
                                        
                                            <img src={img} alt="" style={{padding:'50px'}}/>
                                        </Link>
                                        <div className="course-category">
                                            <div className="course-cate">
                                                <a href={`/shop/${cate}`}>{cate}</a>
                                            </div>
                                            <div className="course-reiew">
                                                <Rating />
                                            </div>
                                        </div>
                                    </div>

                                    {/* content  */}
                                    <div className="course-content">
                                        <Link to={`/shop/${id}`}><h5 style={{height:'40px'}}>{name}</h5></Link>
                                        <div className="course-footer">
                                            <div className="course-author">
                                                <Link to={`/shop/${cate}`} className="ca-name">{seller}</Link>
                                            </div>
                                            <div className="course-price" style={{color:'#b4335e'}}>${price}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) })
                }
            </div>
        </div>
    </div>
</div>
  )
}

export default CategoryShowCase
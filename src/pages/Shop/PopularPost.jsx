
import { Link } from "react-router-dom";

const title = "Bài viết nổi bật";

const postList = [
    {
        id:1,
        imgUrl: '/src/assets/images/blog/10.jpg',
        imgAlt: 'rajibraj91',
        title: 'Săn ngay máy sấy bơm nhiệt Panasonic, rinh combo quà tặng tích hợp đến hơn 5 triệu đồng',
        date: 'Jun 05,2024',
    },
    {
        id:2,
        imgUrl: '/src/assets/images/blog/11.jpg',
        imgAlt: 'rajibraj91',
        title: 'Trả góp online cùng HomeCredit - Giao hàng tại nhà - Cơ hội nhận quà hấp dẫn',
        date: 'Nov 11,2024',
    },
    {
        id:3,
        imgUrl: '/src/assets/images/blog/12.jpg',
        imgAlt: 'rajibraj91',
        title: 'Ưu đãi ngập tràn khi thanh toán bằng VNPAY tại Điện máy XANH tháng 11/2024',
        date: 'Nov 11,2024',
    },
    {
        id:4,
        imgUrl: '/src/assets/images/blog/09.jpg',
        imgAlt: 'rajibraj91',
        title: 'Mua máy nước nóng tiện lợi, gần nhà phủ sóng 63 tỉnh thành với Điện máy XANH',
        date: 'Nov 11,2024',
    },
]

const PopularPost = () => {
    return (
        <div className="widget widget-post">
            <div className="widget-header">
                <h5 className="title">{title}</h5>
            </div>
            <ul className="widget-wrapper">
                {postList.map((blog, i) => (
                    <li className="d-flex gap-1 justify-content-between" key={i} >
                        <div className="">
                            <Link to={`/blog/${blog.id}`}><img style={{width:'120px'}} src={`${blog.imgUrl}`} alt={`${blog.imgAlt}`} /></Link>
                        </div>
                        <div className="post-content">
                            <Link to={`/blog/${blog.id}`}><h6>{blog.title}</h6></Link>
                            <p>{blog.date}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
 
export default PopularPost;
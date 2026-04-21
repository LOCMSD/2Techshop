
import { Link } from "react-router-dom";

const categoryList = [
    {
        imgUrl: 'src/assets/cateLink/8.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        category: 'printer',
        title: 'Máy in',
    },
    {
        imgUrl: 'src/assets/cateLink/9.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        category: 'airpurifier',
        title: 'Máy lọc không khí',
    },
    {
        imgUrl: 'src/assets/cateLink/10.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        category: 'waterheater',
        title: 'Máy nước nóng',
    },
    {
        imgUrl: 'https://glenindia.com/cdn/shop/products/1_86730cd7-ee2b-43a4-b928-2befdfc4e64c_700x700.jpg?v=1664182290',
        imgAlt: 'category rajibraj91 rajibraj',
        category: 'inductioncooker',
        title: 'Bếp từ',
    },
    {
        imgUrl: 'src/assets/cateLink/12.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        category: 'speaker',
        title: 'Loa',
    },
    {
        imgUrl: 'src/assets/cateLink/13.jpg',
        imgAlt: 'category rajibraj91 rajibraj',
        category: 'oil-fryer',
        title: 'Nồi chiên không dầu',
    },
]

const CategoryLink2 = () => {
  return (
    <div className="category-section style-4" style={{margin:'40px 0 60px 0'}}>
    <div className="container">
        <div className="section-wrapper">
            <div className="row justify-content-center row-cols-lg-6 row-cols-md-3 row-cols-2">
                {categoryList.map((val, i) => (
                    <div className="col" key={i} >
                        <Link to={`/${val.category}`} className="category-item">
                            <div className="category-inner" >
                                <div className="category-thumb" style={{height:'200px', padding:'20px 5px 5px 5px'}}>
                                    <img src={`${val.imgUrl}`} alt={`${val.imgAlt}`} style={{width:'400px'}}/>
                                </div>
                                <div className="category-content">
                                    <h6>{val.title}</h6>
                                </div>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
 
        </div>
    </div>
</div>
  )
}

export default CategoryLink2
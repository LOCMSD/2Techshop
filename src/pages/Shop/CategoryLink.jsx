/* eslint-disable react/prop-types */
import Data from "/src/products.json";
import { Link } from "react-router-dom";
import './ProductDisplay.css'

const categoryList = [
  {
      imgUrl: 'src/assets/cateLink/1.avif',
      imgAlt: 'category rajibraj91 rajibraj',
      category: 'fridge',
      title: 'Tủ lạnh',
  },
  {
      imgUrl: 'src/assets/cateLink/2.webp',
      imgAlt: 'category rajibraj91 rajibraj',
      category: 'waterpurifier',
      title: 'Máy lọc nước',
  },
  {
      imgUrl: 'src/assets/cateLink/3.avif',
      imgAlt: 'category rajibraj91 rajibraj',
      category: 'washingmachine',
      title: 'Máy giặt',
  },
  {
      imgUrl: 'src/assets/cateLink/4.webp',
      imgAlt: 'category rajibraj91 rajibraj',
      category: 'ricecooker',
      title: 'Nồi cơm điện',
  },
  {
      imgUrl: 'src/assets/cateLink/5.jpg',
      imgAlt: 'category rajibraj91 rajibraj',
      category: 'tivi',
      title: 'Tivi',
  },
  {
    imgUrl: 'src/assets/cateLink/6.jpg',
    imgAlt: 'category rajibraj91 rajibraj',
    category: 'airconditioner',
    title: 'Máy lạnh',
  }
]
// const CategoryLink = () => {
//   return (
//     <>

//       <div className='links-container widget'>
//         <div style={{display:'flex', flexWrap:'nowrap', width:'49.3%', justifyContent:'space-between'}}>
//           {cateLinks.map((link, i) => (
//             <Link to={`/${link.category}`} className="link-btn btn" key={i}>
//               <img
//                 src={link.img}
//                 alt=""
//                 style={{width: '120px', marginBottom: '5px', padding: '10px'}}
//               />
//               <p>{link.title}</p>
//             </Link>
//           ))}
//         </div>

//         <div style={{display:'flex', flexWrap:'nowrap', width:'49.3%', justifyContent:'space-between'}}>
//           {cateLinks2.map((link, i) => (
//             <Link to={`/${link.category}`} className="link-btn btn" key={i}>
//               <img
//                 src={link.img}
//                 alt=""
//                 style={{width: '120px', marginBottom: '5px', padding: '10px'}}
//               />
//               <p>{link.title}</p>
//             </Link>
//           ))}
//         </div>
//       </div>
//     </>
//   );
// };


const CategoryLink = () => {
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
                                    <img src={`${val.imgUrl}`} alt={`${val.imgAlt}`} style={{marginBottom:'20px'}}/>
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

export default CategoryLink;

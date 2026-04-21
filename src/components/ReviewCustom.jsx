import React, { useState } from "react";
import Rating from "./Sidebar/Rating";

const reviwtitle = "Add a Review";
let ReviewList = [
  {
    imgUrl: "/src/assets/images/instructor/01.jpg",
    imgAlt: "Client thumb",
    name: "Ganelon Boileau",
    date: "Posted on Jun 10, 2022 at 6:57 am",
    desc: "Enthusiast build innovativ initiatives before lonterm high-impact awesome theme seo psd porta monetize covalent leadership after without resource.",
  },
  {
    imgUrl: "/src/assets/images/instructor/02.jpg",
    imgAlt: "Client thumb",
    name: "Morgana Cailot",
    date: "Posted on Jun 10, 2022 at 6:57 am",
    desc: "Enthusiast build innovativ initiatives before lonterm high-impact awesome theme seo psd porta monetize covalent leadership after without resource.",
  },
  {
    imgUrl: "/src/assets/images/instructor/03.jpg",
    imgAlt: "Client thumb",
    name: "Telford Bois",
    date: "Posted on Jun 10, 2022 at 6:57 am",
    desc: "Enthusiast build innovativ initiatives before lonterm high-impact awesome theme seo psd porta monetize covalent leadership after without resource.",
  },
  {
    imgUrl: "/src/assets/images/instructor/04.jpg",
    imgAlt: "Client thumb",
    name: "Cher Daviau",
    date: "Posted on Jun 10, 2022 at 6:57 am",
    desc: "Enthusiast build innovativ initiatives before lonterm high-impact awesome theme seo psd porta monetize covalent leadership after without resource.",
  },
];

const ReviewCustom = () => {
  const [reviewShow, setReviewShow] = useState(true);
  
  const [comments, setComments] = useState(ReviewList);
  const [newComment, setNewComment] = useState({
    name: "",
    email: "",
    message: "",
    rating: 0
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newComment.name && newComment.email && newComment.message) {
      const newCommentData = {
        imgUrl: "/src/assets/images/instructor/01.jpg", 
        imgAlt: "Client thumb",
        name: newComment.name,
        date: "Just now", 
        desc: newComment.message,
      };

      setComments([...comments, newCommentData]);
      setNewComment({ name: "", email: "", message: "", rating: 0 }); 
    } else {
      alert("Please fill in all fields!");
    }
  };

  // Hàm xử lý thay đổi giá trị input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewComment({
      ...newComment,
      [name]: value
    });
  };

  return (
    <>
      <ul
        className={`review-nav lab-ul ${
          reviewShow ? "RevActive" : "DescActive"
        }`}
      >
        <li onClick={() => setReviewShow(!reviewShow)} className="desc">
          Description
        </li>
        <li onClick={() => setReviewShow(!reviewShow)} className="rev">
          Reviews {comments.length}
        </li>
      </ul>

      <div
        className={`review-content ${
          reviewShow ? "review-content-show" : "description-show"
        }`}
      >
        <div className="review-showing">
          <ul className="content lab-ul">
            {comments.map((review, i) => (
              <li key={i}>
                <div className="post-thumb">
                  <img src={`${review.imgUrl}`} alt={`${review.imgAlt}`} />
                </div>
                <div className="post-content">
                  <div className="entry-meta">
                    <div className="posted-on">
                      <a href="#">{review.name}</a>
                      <p>{review.date}</p>
                    </div>
                    <Rating />
                  </div>
                  <div className="entry-content">
                    <p>{review.desc}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="client-review">
            <div className="review-form">
              <div className="review-title">
                <h5>{reviwtitle}</h5>
              </div>
              <form onSubmit={handleSubmit} className="row">
                <div className="col-md-4 col-12">
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={newComment.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-4 col-12">
                  <input
                    type="text"
                    name="email"
                    placeholder="Your Email *"
                    value={newComment.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="col-md-4 col-12">
                  <div className="rating">
                    <span className="rating-title">Your Rating : </span>
                    <Rating />
                  </div>
                </div>
                <div className="col-md-12 col-12">
                  <textarea
                    rows="8"
                    name="message"
                    placeholder="Type Here Message"
                    value={newComment.message}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div className="col-12">
                  <button className="default-button" type="submit">
                    <span>Submit Review</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

          <div className="description">
            <p>
            Kiểu tủ:
            Multi Door - 4 cánh
            Dung tích sử dụng:
            488 lít - 4 - 5 người
            Dung tích tổng:
            511 lít
            Dung tích ngăn đá:
            159 lít
            Dung tích ngăn lạnh:
            329 lít
            Chất liệu cửa tủ lạnh:
            Thép không gỉ
            Chất liệu khay ngăn lạnh:
            Kính chịu lực
            Chất liệu ống dẫn gas, dàn lạnh:
            Ống dẫn gas bằng Đồng - Lá tản nhiệt bằng Nhôm
            Năm ra mắt:
            2021
            Sản xuất tại:
            Trung Quốc
            </p>
          <div className="post-item">
            <div className="post-thumb">
              <img src="/src/assets/categories/fridge/1.jpg" alt="shop" style={{padding:'50px'}}/>
            </div>
            <div className="post-content">
              <ul className="lab-ul">
                <li>Nếu dùng cho hoạt động kinh doanh (nhà máy, khách sạn, giặt ủi,...) thì không được bảo hành.</li>
                <li>
                Hư gì đổi nấy 12 tháng tận nhà (miễn phí tháng đầu) Xem chi tiết</li>
                <li>Thùng tủ lạnh có: Sách hướng dẫn</li>
                <li>
                  Nulla tellus mi, vulputate adipiscing cursus eu, suscipit id
                  nulla.
                </li>
                <li>Donec a neque libero.</li>
                <li>Pellentesque aliquet, sem eget laoreet ultrices.</li>
                <li>Morbi ornare lectus quis justo gravida semper..</li>
              </ul>
            </div>
          </div>
          <p>
          Với thiết kế có thể lấy nước bên ngoài mà không cần mở tủ, vô cùng tiện lợi.
          Được trang bị tiện ích lấy nước ngay bên ngoài mà không cần mở cánh tủ, tránh làm khí lạnh thoát ra ngoài lãng phí.
          </p>

          
        </div>
      </div>
    </>
  );
};

export default ReviewCustom;

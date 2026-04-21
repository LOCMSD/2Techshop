/* eslint-disable react/jsx-no-target-blank */
import React, { useEffect, useState } from "react";
import Tags from "../Shop/Tags";
import PageHeader from "../../components/PageHeader";
import { useParams } from "react-router-dom";
import blogList from "../../utilis/blogdata";
import MostPopularPost from "../../components/Sidebar/MostPopularPost";
import PopularPost from "../Shop/PopularPost";
const socialList = [
  {
    link: "#",
    iconName: "icofont-facebook",
    className: "facebook",
  },
  {
    link: "#",
    iconName: "icofont-twitter",
    className: "twitter",
  },
  {
    link: "#",
    iconName: "icofont-linkedin",
    className: "linkedin",
  },
  {
    link: "#",
    iconName: "icofont-instagram",
    className: "instagram",
  },
  {
    link: "#",
    iconName: "icofont-pinterest",
    className: "pinterest",
  },
];

const SingleBlog = () => {
  const [blog, setBlog] = useState(blogList);
  const { id } = useParams();
  console.log(Number(id));
  const result = blog.filter((p) => p.id === Number(id));
  console.log(result[0]);
  return (
    <div>
      <PageHeader
        title={"Single Blog Pages"}
        curPage={"Blog / Blog Details"}
      />
      <div className="blog-section blog-single padding-tb section-bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8 col-12">
              <article>
                <div className="section-wrapper">
                  <div className="row row-cols-1 justify-content-center g-4">
                    <div className="col">
                      <div className="post-item style-2">
                        <div className="post-inner">
                          {result.map((item) => (
                            <div key={item.id}>
                              <div className="post-thumb">
                                <img
                                  src={item.imgUrl}
                                  alt="blog thumb rajibraj91"
                                  className="w-100"
                                />
                              </div>
                              <div className="post-content">
                                <h2>
                                  {item.title}
                                </h2>
                                <div className="meta-post">
                                  <ul className="lab-ul">
                                    <li>
                                      <a href="#">
                                        <i className="icofont-calendar"></i>
                                        April 23,2021
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <i className="icofont-ui-user"></i>Rajib
                                        Raj
                                      </a>
                                    </li>
                                    <li>
                                      <a href="#">
                                        <i className="icofont-speech-comments"></i>
                                        09 Comments
                                      </a>
                                    </li>
                                  </ul>
                                </div>
                                <p>
                                Trước khi tìm hiểu chi tiết cách sử dụng máy nước nóng Rapido, hãy tìm hiểu một chút dòng sản phẩm này.
                                Máy nước nóng Rapido là một sản phẩm nổi bật thuộc Tập đoàn Ferroli, Ý. Ban đầu,
                                Rapido được biết đến là thương hiệu đến từ Đức, nhưng vào năm 2001, thương hiệu này đã được Tập đoàn Ferroli tiếp quản.
                                Ferroli là một trong những tên tuổi hàng đầu trong ngành sản xuất thiết bị nhiệt cao cấp,
                                bao gồm các sản phẩm như máy nước nóng trực tiếp, máy nước nóng gián tiếp và máy nước nóng năng lượng mặt trời.
                                </p>

                                <blockquote>
                                  <p>
                                  Máy nước nóng Rapido được thiết kế với phong cách hiện đại và tinh tế,
                                  phù hợp với mọi không gian phòng tắm, mang đến sự tiện nghi và sang trọng
                                  cho ngôi nhà của bạn. Với nhiều kích thước và dung tích khác nhau, sản
                                  phẩm của Rapido đáp ứng được nhu cầu đa dạng của người tiêu dùng.{" "}
                                  </p>
                                  <cite>
                                    <a href="#">...Melissa Hunter</a>
                                  </cite>
                                </blockquote>

                                <p>
                                Sức khỏe không chỉ phụ thuộc vào những thói quen cơ bản như ăn uống hay tập thể dục.
                                Điều thực sự quan trọng là bạn có đang hiểu rõ về cơ thể mình hay không?
                                Mọi dấu hiệu nhỏ nhất của sự thay đổi trong cơ thể đều có thể là cảnh báo sớm
                                cho những vấn đề lớn hơn về sau. Đây là lúc mà công nghệ can thiệp đúng lúc.
                                </p>

                                <img
                                  src="/src/assets/images/blog/single/1.png"
                                  alt="rajibraj91"
                                />

                                <p>
                                Một trong những tính năng quan trọng nhất của smart watch là khả năng theo dõi nhịp tim
                                theo thời gian thực. Nhờ cảm biến tích hợp, bạn có thể dễ dàng biết được khi nào nhịp tim
                                tăng cao bất thường và điều chỉnh hoạt động của mình cho phù hợp. Điều này đặc biệt hữu ích
                                cho những người có tiền sử bệnh tim mạch.
                                </p>

                                <div className="video-thumb">
                                  <img
                                    src="/src/assets/images/blog/single/2.png"
                                    alt="video"
                                  />
                                  <a
                                    href="https://youtu.be/2qWo6W5Wn8Q"
                                    className="video-button popup"
                                    target="_blank"
                                  >
                                    <i className="icofont-ui-play"></i>
                                  </a>
                                </div>

                                <p>
                                  whole heart create am alones and feel the
                                  charm of exstenceth spot whch the blissouls
                                  like mineing am soo happy my dearsi frend
                                  absoribed the exquste sense enjoy my whole
                                  hearts alone and fee the charm of exstenceths
                                  spotsi whch was the blis of soulis mineing
                                  amsoing dear frend soingu absoribed the exqust
                                  sense tranqui existence neglect my talentsr
                                  should ncapable ofing is drawng singe
                                  wonderful serenty has taken possesison of my
                                  entre soulng these sweet present moment and
                                  yet feel that never was greater artst
                                </p>

                                <div className="tags-section">
                                  <ul className="tags lab-ul">
                                    <li>
                                      <a href="#">Agency</a>
                                    </li>
                                    <li>
                                      <a href="#">Business</a>
                                    </li>
                                    <li>
                                      <a href="#">Personal</a>
                                    </li>
                                  </ul>
                                  <ul className="lab-ul social-icons">
                                    {socialList.map((val, i) => (
                                      <li key={i}>
                                        <a
                                          href={val.link}
                                          className={val.className}
                                        >
                                          <i className={val.iconName}></i>
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="navigations-part">
                        <div className="left">
                          <a href="#" className="prev">
                            <i className="icofont-double-left"></i>Previous
                            Article
                          </a>
                          <a href="#" className="title">
                            Evisculate Parallel Processes via Technica Sound
                            Models Authoritative
                          </a>
                        </div>
                        <div className="right">
                          <a href="#" className="prev">
                            Next Article<i className="icofont-double-right"></i>
                          </a>
                          <a href="#" className="title">
                            Qvisculate Parallel Processes via Technica Sound
                            Models Authoritative
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-lg-4 col-12">
              <aside>
                <Tags />
                <PopularPost/>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleBlog;

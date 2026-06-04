import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
const Footer = dynamic(() => import("@/component/footer/footer"));
const Header = dynamic(() => import("@/component/header/header"));
import style from "../../styles/moduleCss/blogDetails.module.css";
import axios from "axios";
import { useRouter } from "next/router";
import Image from "next/image";
import SeoHead from "@/component/SeoHead";

const BlogDetails = () => {
  const router = useRouter();
  const id = router.query.id;
  const [blog, setBlogs] = useState([]);
  const [ads, setAds] = useState([]);
  const [isloading, setIsLoading] = useState(false);

  async function getUser() {
    try {
      const response = await axios.get(
        `https://skipthegame-live-backend.vercel.app/api/blogs/single?q=${id}`,
      );

      const data = response.data.data.blogs;
      setBlogs(data?.[0]);
      setIsLoading(false);
      getAds(data);
    } catch (error) {
      setIsLoading(false);
      console.error(error);
    }
  }

  async function getAds(data) {
    try {
      const response = await axios.get(
        `https://skipthegame-live-backend.vercel.app/api/sideads/category?category=${data?.[0]?.category}`,
      );

      const datas = response.data.ads;

      setAds(datas);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    setIsLoading(true);
    if (!id) {
      return;
    } else if (id) {
      getUser();
    }
  }, [id]);

  return (
    <div className='bg-gray-200'>
      <SeoHead
        title={blog?.title || "Blog — Skip The Games"}
        description={blog?.metaDesc || ""}
        keywords={blog?.metaKey || ""}
        canonical={`/blog/${id}`}
        ogImage={blog?.image}
        ogType="article"
        jsonLd={blog ? {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": blog.title,
          "description": blog.metaDesc,
          "image": blog.image,
          "datePublished": blog.createdAt,
          "author": { "@type": "Organization", "name": "Skip The Games" },
          "publisher": {
            "@type": "Organization",
            "name": "Skip The Games",
            "url": process.env.NEXT_PUBLIC_SITE_URL || "https://skipthegame.live"
          }
        } : undefined}
      />
      <Header />
      {isloading ? (
        <img
          className='block m-auto'
          width={100}
          src='/loader.gif'
          alt='skipthegames.live'
        />
      ) : (
        <>
          <div className={style.blogContainer}>
            <div className='bg-white p-3 m-4 sm:m-10'>
              <Image
                className={style.blogImages}
                width={500}
                height={100}
                src={blog?.image}
                alt='blog image'
              />
              <br />
              {blog?.category == "Adult" ? (
                <span className={style.category}> {blog?.category} </span>
              ) : (
                ""
              )}

              {blog?.category == "Dating" ||
              blog?.category == "Community" ||
              blog?.category == "Services" ? (
                <span className={style.category1}> {blog?.category} </span>
              ) : (
                ""
              )}

              {blog?.category == "For Sell" ||
              blog?.category == "Jobs" ||
              blog?.category == "Sport and Fitness" ? (
                <span className={style.category2}> {blog?.category} </span>
              ) : (
                ""
              )}

              {blog?.category == "Housing" ||
              blog?.category == "Electronics and Computer" ||
              blog?.category == "Pets" ? (
                <span className={style.category3}> {blog?.category} </span>
              ) : (
                ""
              )}
              <br />
              <h1 className='text-2xl text-black font-bold'>
                {blog?.title}
                <br className='block sm:hidden ' />
                <span className='text-sm font-normal'></span>
              </h1>
              <br />

              <div
                className={style.desc}
                dangerouslySetInnerHTML={{
                  __html: blog?.desc,
                }}
              ></div>
            </div>
            <div className=' p-3 m-4 sm:m-8 h-fit'>
              {ads.map((a) => (
                <div className={style.othersLinkContainer} key={a._id}>
                  <a href={`${a.link}`} target='_blank' rel='noreferrer'>
                    <Image
                      className={style.othersLinkImage}
                      src={`${a.image}`}
                      width={1000}
                      height={800}
                      alt='image'
                    />
                    <p className='text-blue-400'>{a.title}</p>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
      <Footer />
    </div>
  );
};

export default BlogDetails;

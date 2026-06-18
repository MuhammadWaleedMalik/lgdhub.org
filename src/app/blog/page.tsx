"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Blog posts data
const blogPosts = [
  {
    id: 5962,
    title: "Jewel Box – Revolutionizes the Indian Luxury Market with a 5-Shark Deal on Lab-Grown Diamonds",
    date: "February 14, 2024",
    image: "http://www.lgdtrade.com/blog/wp-content/uploads/2024/02/Blog-Lgd-42.jpg",
    link: "http://www.lgdtrade.com/blog/jewel-box-revolutionizes-the-indian-luxury-market-with-a-5-shark-deal-on-lab-grown-diamonds/",
    category: "Blog",
    excerpt: "In a recent episode of Shark Tank India, the spotlight shone on Jewel Box, a startup specializing in lab-grown diamonds (LGDs). The remarkable turn of events saw all five Sharks…",
    author: "lgdtrade"
  },
  {
    id: 5956,
    title: "Crysdiam & Koin International's Lab Grown Rough Diamond Tender: Dubai 28th-30th November",
    date: "November 27, 2023",
    image: "http://www.lgdtrade.com/blog/wp-content/uploads/2023/11/IMG-20231125-WA0005-1024x1449.jpg",
    link: "http://www.lgdtrade.com/blog/crysdiam-koin-internationals-lab-grown-rough-diamond-tender-dubai-28th-30th-november/",
    category: "Blog",
    excerpt: "LGDM Family: Here is what's happening this week in the world of Lab Grown Diamonds. Crysdiam is hosting a tender on lab grown rough diamonds along with Koin International in…",
    author: "lgdtrade"
  },
  {
    id: 5951,
    title: "Lab-Grown Diamonds in Fashion: Trends and Celebrity Endorsements",
    date: "October 3, 2023",
    image: "http://www.lgdtrade.com/blog/wp-content/uploads/2023/10/Blog-Lgd-41.jpg",
    link: "http://www.lgdtrade.com/blog/lab-grown-diamonds-in-fashion-trends-and-celebrity-endorsements/",
    category: "Blog",
    excerpt: "In recent years, lab-grown diamonds have emerged as a game-changer in the world of fashion and luxury. These ethically and environmentally conscious gems have garnered significant attention and are increasingly…",
    author: "lgdtrade"
  },
  {
    id: 5947,
    title: "Top 101 Lab Grown Diamond Suppliers in India",
    date: "September 8, 2023",
    image: "http://www.lgdtrade.com/blog/wp-content/uploads/2023/09/a.jpg",
    link: "http://www.lgdtrade.com/blog/top-101-lab-grown-diamond-suppliers-in-india/",
    category: "Blog",
    excerpt: "Which supplier comes to mind when you think of lab grown diamonds? Whether you are totally green about this or you may have a few in mind, this article will…",
    author: "lgdtrade"
  },
  {
    id: 5938,
    title: "Top 10 Lab Grown Diamond Trading Websites",
    date: "November 29, 2022",
    image: "http://www.lgdtrade.com/blog/wp-content/uploads/2022/11/4.jpg",
    link: "http://www.lgdtrade.com/blog/top-10-lab-grown-diamond-trading-websites/",
    category: "Blog",
    excerpt: "Buying lab grown diamonds requires extensive research. It is a huge investment you are making so you want to get it right. This top 10 lab grown diamond trading website…",
    author: "lgdtrade"
  }
];

// Featured slider posts
const featuredPosts = [
  {
    id: 1,
    title: "Top Reasons Synthetic Diamonds Are Cheaper than Natural Diamonds",
    image: "http://www.lgdtrade.com/blog/wp-content/uploads/2019/08/Top-Reasons-Synthetic-Diamonds-Are-Cheaper-than-Natural.jpg",
    link: "http://www.lgdtrade.com/blog/synthetic-diamonds-cheaper-natural-diamonds/",
    excerpt: "Diamonds are forever and that's the reason it always has been in heavy demand. In fact, some specific types of jewelry, such as wedding rings, engagement rings, etc., diamonds are…"
  },
  {
    id: 2,
    title: "Why Price Differs between Mined and Synthetic Diamonds?",
    image: "http://www.lgdtrade.com/blog/wp-content/uploads/2019/08/Why-Price-Differs-between-Mined-and-Synthetic-Diamonds.jpg",
    link: "http://www.lgdtrade.com/blog/why-price-differs-between-mined-and-synthetic-diamonds/",
    excerpt: "Diamonds are beautiful in all forms and it is forever. The demand for diamonds keeps on getting increased day by day and mined diamonds are available in limited numbers. Furthermore,…"
  },
  {
    id: 3,
    title: "Know Closely Lab Created Diamonds and Stimulants",
    image: "http://www.lgdtrade.com/blog/wp-content/uploads/2019/08/Know-Closely-Lab-Created-Diamonds-and-Stimulants-1.jpg",
    link: "http://www.lgdtrade.com/blog/know-lab-created-diamonds-and-stimulants/",
    excerpt: "The natural diamonds are created under the earth and it takes thousands of years. The extraction of natural diamonds also negatively affects natural resources and that is why they are…"
  },
  {
    id: 4,
    title: "What Is More Important: Diamond Cut or Color?",
    image: "http://www.lgdtrade.com/blog/wp-content/uploads/2019/08/What-Is-More-Important_-Diamond-Cut-or-Color.jpg",
    link: "http://www.lgdtrade.com/blog/what-is-more-important-diamond-cut-or-color/",
    excerpt: "Both diamond cut and color are used as evaluation factors to define the quality of a diamond. However, which is more important in the quality assessment process of a diamond…"
  }
];

// Tags data
const tags = [
  { name: "4Cs Diamonds", count: 1, link: "#" },
  { name: "Cubic Zirconia", count: 1, link: "#" },
  { name: "cultivated diamonds", count: 1, link: "#" },
  { name: "cultured diamonds", count: 2, link: "#" },
  { name: "CVD Diamonds", count: 7, link: "#" },
  { name: "Diamond Cut", count: 2, link: "#" },
  { name: "Diamond Shapes", count: 2, link: "#" },
  { name: "HPHT Diamonds", count: 5, link: "#" },
  { name: "lab created diamonds", count: 6, link: "#" },
  { name: "lab grown diamonds", count: 16, link: "#" },
  { name: "man-made diamonds", count: 5, link: "#" },
  { name: "Mined Diamonds", count: 4, link: "#" },
  { name: "synthetic diamonds", count: 13, link: "#" }
];

export default function BlogPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;
  const totalPages = Math.ceil(blogPosts.length / postsPerPage);
  
  const currentPosts = blogPosts.slice(0, postsPerPage);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredPosts.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredPosts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredPosts.length) % featuredPosts.length);
  };

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="blog-wrapper">
        {/* Featured Content Slider */}
        <div id="featured-content">
          <div className="bx-wrapper">
            <div className="bx-viewport">
              {featuredPosts.map((post, index) => (
                <div 
                  key={post.id} 
                  className={`featured-slide ${index === currentSlide ? 'active' : ''}`}
                  style={{ display: index === currentSlide ? 'block' : 'none' }}
                >
                  <a className="thumbnail-link" href={post.link}>
                    <div className="thumbnail-wrap">
                      <img src={post.image} alt={post.title} />
                    </div>
                    <div className="gradient"></div>
                  </a>
                  <div className="entry-header clear">
                    <h2 className="entry-title">
                      <a href={post.link}>{post.title}</a>
                    </h2>
                  </div>
                  <div className="entry-summary">
                    <p>{post.excerpt}</p>
                    <span className="read-more">
                      <a href={post.link}>Continue Reading »</a>
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bx-controls">
              <div className="bx-controls-direction">
                <a className="bx-prev" onClick={prevSlide}>Prev</a>
                <a className="bx-next" onClick={nextSlide}>Next</a>
              </div>
              <div className="bx-pager">
                {featuredPosts.map((_, index) => (
                  <div key={index} className="bx-pager-item">
                    <a 
                      href="#" 
                      data-slide-index={index} 
                      className={`bx-pager-link ${index === currentSlide ? 'active' : ''}`}
                      onClick={(e) => { e.preventDefault(); goToSlide(index); }}
                    >
                      {index + 1}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div id="content" className="site-content container clear">
          <div id="primary" className="content-area clear">
            <main id="main" className="site-main clear">
              <div id="recent-content" className="content-list">
                {currentPosts.map((post) => (
                  <div key={post.id} id={`post-${post.id}`} className="clear post-item">
                    <a className="thumbnail-link" href={post.link}>
                      <div className="thumbnail-wrap">
                        <img src={post.image} alt={post.title} />
                      </div>
                    </a>
                    <div className="entry-category">
                      <a href="#" title="View all posts in Blog">Blog</a>
                    </div>
                    <h2 className="entry-title">
                      <a href={post.link}>{post.title}</a>
                    </h2>
                    <div className="entry-meta">
                      <span className="entry-author">
                        <a href="#">{post.author}</a>
                      </span>
                      <span className="entry-date">{post.date}</span>
                      <span className="entry-comment">
                        <a href="#">Leave a Comment</a>
                      </span>
                    </div>
                    <div className="entry-summary">
                      <p>{post.excerpt}</p>
                      <span className="read-more">
                        <a href={post.link}>Read more »</a>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </main>

            {/* Pagination */}
            <nav className="navigation pagination">
              <div className="nav-links">
                <span aria-current="page" className="page-numbers current">1</span>
                <a className="page-numbers" href="#">2</a>
                <span className="page-numbers dots">…</span>
                <a className="page-numbers" href="#">16</a>
                <a className="next page-numbers" href="#">Next</a>
              </div>
            </nav>
          </div>

          {/* Sidebar */}
          <aside id="secondary" className="widget-area sidebar">
            <div id="search-2" className="widget widget_search">
              <form role="search" method="get" className="search-form" action="#">
                <label>
                  <span className="screen-reader-text">Search for:</span>
                  <input type="search" className="search-field" placeholder="Search …" name="s" />
                </label>
                <input type="submit" className="search-submit" value="Search" />
              </form>
            </div>
            <div id="tag_cloud-3" className="widget widget_tag_cloud">
              <h2 className="widget-title">Tags</h2>
              <div className="tagcloud">
                {tags.map((tag, index) => (
                  <a key={index} href={tag.link} className="tag-cloud-link">
                    {tag.name}
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <style jsx>{`
        .blog-wrapper {
          width: 100%;
          overflow-x: hidden;
          background: #f8f9fa;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .clear {
          clear: both;
        }

        /* Featured Content */
        #featured-content {
          position: relative;
          background: #1a1a2e;
          margin-bottom: 50px;
        }

        .bx-wrapper {
          position: relative;
          max-width: 100%;
        }

        .bx-viewport {
          overflow: hidden;
          position: relative;
          height: auto;
        }

        .featured-slide {
          position: relative;
          min-height: 400px;
        }

        .featured-slide .thumbnail-link {
          display: block;
        }

        .featured-slide .thumbnail-wrap {
          position: relative;
          overflow: hidden;
        }

        .featured-slide img {
          width: 100%;
          height: 400px;
          object-fit: cover;
        }

        .gradient {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 200px;
          background: linear-gradient(to bottom, transparent, rgba(0,0,0,0.8));
        }

        .featured-slide .entry-header {
          position: absolute;
          bottom: 100px;
          left: 50px;
          right: 50px;
          color: white;
          z-index: 2;
        }

        .featured-slide .entry-title {
          font-size: 28px;
          margin-bottom: 15px;
        }

        .featured-slide .entry-title a {
          color: white;
          text-decoration: none;
        }

        .featured-slide .entry-summary {
          position: absolute;
          bottom: 30px;
          left: 50px;
          right: 50px;
          color: rgba(255,255,255,0.8);
          z-index: 2;
        }

        .featured-slide .entry-summary p {
          margin-bottom: 10px;
        }

        .read-more a {
          color: #ff6b35;
          text-decoration: none;
          font-weight: 600;
        }

        .bx-controls {
          position: absolute;
          bottom: 20px;
          right: 20px;
          z-index: 3;
          display: flex;
          gap: 10px;
        }

        .bx-controls-direction {
          display: flex;
          gap: 5px;
        }

        .bx-prev, .bx-next {
          background: rgba(0,0,0,0.5);
          color: white;
          padding: 5px 10px;
          border-radius: 5px;
          cursor: pointer;
          text-decoration: none;
        }

        .bx-pager {
          display: flex;
          gap: 5px;
          margin-left: 10px;
        }

        .bx-pager-link {
          display: inline-block;
          width: 10px;
          height: 10px;
          background: rgba(255,255,255,0.5);
          border-radius: 50%;
          text-indent: -9999px;
          cursor: pointer;
        }

        .bx-pager-link.active {
          background: #ff6b35;
        }

        /* Content Area */
        #primary {
          float: left;
          width: 70%;
        }

        #secondary {
          float: right;
          width: 25%;
        }

        /* Blog Posts */
        .post-item {
          background: white;
          margin-bottom: 30px;
          padding: 20px;
          border-radius: 8px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }

        .thumbnail-link {
          display: block;
          margin-bottom: 15px;
        }

        .thumbnail-wrap img {
          width: 100%;
          height: auto;
          border-radius: 8px;
        }

        .entry-category {
          margin-bottom: 10px;
        }

        .entry-category a {
          background: #ff6b35;
          color: white;
          padding: 3px 10px;
          border-radius: 20px;
          font-size: 12px;
          text-decoration: none;
        }

        .entry-title {
          font-size: 22px;
          margin: 10px 0;
        }

        .entry-title a {
          color: #1a4a35;
          text-decoration: none;
        }

        .entry-title a:hover {
          color: #ff6b35;
        }

        .entry-meta {
          font-size: 13px;
          color: #888;
          margin-bottom: 15px;
        }

        .entry-meta span {
          margin-right: 15px;
        }

        .entry-meta a {
          color: #888;
          text-decoration: none;
        }

        .entry-summary p {
          color: #666;
          line-height: 1.6;
          margin-bottom: 15px;
        }

        /* Pagination */
        .pagination {
          text-align: center;
          margin: 40px 0;
        }

        .nav-links {
          display: inline-block;
        }

        .page-numbers {
          display: inline-block;
          padding: 8px 12px;
          margin: 0 3px;
          background: white;
          border: 1px solid #ddd;
          border-radius: 5px;
          text-decoration: none;
          color: #333;
        }

        .page-numbers.current {
          background: #ff6b35;
          border-color: #ff6b35;
          color: white;
        }

        .page-numbers.dots {
          border: none;
          background: none;
        }

        /* Sidebar Widgets */
        .widget {
          background: white;
          padding: 20px;
          border-radius: 8px;
          margin-bottom: 30px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
        }

        .widget-title {
          font-size: 18px;
          color: #1a4a35;
          margin-bottom: 20px;
          padding-bottom: 10px;
          border-bottom: 2px solid #ff6b35;
        }

        .search-form {
          display: flex;
        }

        .search-field {
          flex: 1;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 5px 0 0 5px;
          outline: none;
        }

        .search-submit {
          padding: 10px 20px;
          background: #ff6b35;
          color: white;
          border: none;
          border-radius: 0 5px 5px 0;
          cursor: pointer;
        }

        .tagcloud {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .tag-cloud-link {
          display: inline-block;
          padding: 5px 12px;
          background: #f0f0f0;
          color: #666;
          text-decoration: none;
          border-radius: 20px;
          font-size: 13px;
          transition: all 0.3s ease;
        }

        .tag-cloud-link:hover {
          background: #ff6b35;
          color: white;
        }

        /* Responsive */
        @media (max-width: 992px) {
          #primary, #secondary {
            float: none;
            width: 100%;
          }
          #secondary {
            margin-top: 30px;
          }
          .featured-slide .entry-header {
            left: 20px;
            right: 20px;
            bottom: 80px;
          }
          .featured-slide .entry-title {
            font-size: 22px;
          }
          .featured-slide .entry-summary {
            left: 20px;
            right: 20px;
            bottom: 20px;
            font-size: 14px;
          }
        }

        @media (max-width: 768px) {
          .featured-slide img {
            height: 300px;
          }
          .featured-slide .entry-header {
            bottom: 100px;
          }
          .featured-slide .entry-title {
            font-size: 18px;
          }
          .featured-slide .entry-summary {
            display: none;
          }
          .post-item {
            padding: 15px;
          }
          .entry-title {
            font-size: 18px;
          }
        }

        @media (max-width: 480px) {
          .featured-slide img {
            height: 250px;
          }
          .featured-slide .entry-header {
            bottom: 60px;
            left: 15px;
            right: 15px;
          }
          .featured-slide .entry-title {
            font-size: 16px;
          }
          .bx-controls {
            bottom: 10px;
            right: 10px;
          }
        }
      `}</style>
    </>
  );
}
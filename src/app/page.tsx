"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

// Client logos data
const clientLogos = [
  { id: 1, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img1.png", alt: "client logo 1" },
  { id: 2, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img2.png", alt: "client logo 2" },
  { id: 3, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img3.png", alt: "client logo 3" },
  { id: 4, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img4.png", alt: "client logo 4" },
  { id: 5, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img5.png", alt: "client logo 5" },
  { id: 6, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img6.png", alt: "client logo 6" },
  { id: 7, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img7.png", alt: "client logo 7" },
  { id: 8, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img8.png", alt: "client logo 8" },
  { id: 9, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img9.png", alt: "client logo 9" },
  { id: 10, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img10.png", alt: "client logo 10" },
  { id: 11, src: "https://www.lgdtrade.com/assets/FrontEnd/images/client-img12.png", alt: "client logo 12" },
];

// App features data
const appFeatures = [
  {
    id: 1,
    icon: "fa fa-sign-in-alt",
    title: "Login",
    description: "Login and get in direct touch with certified traders across the globe"
  },
  {
    id: 2,
    icon: "fa fa-search",
    title: "Stone Search",
    description: "Search and find diamonds quickly with respect to your personal demands"
  },
  {
    id: 3,
    icon: "fa fa-shield-alt",
    title: "LGD Trade",
    description: "Buy smarter, trade faster! Observe complete market insights of lab grown diamond alond with prices and quality"
  },
  {
    id: 4,
    icon: "fa fa-gem",
    title: "Diamonds",
    description: "Browse through a large inventory of lab grown diamonds from live database and choose the best deal for you"
  },
  {
    id: 5,
    icon: "fa fa-file-alt",
    title: "Enquiry",
    description: "Make a quick enquiry for the stone you are interested in"
  }
];

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showNewsletter, setShowNewsletter] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const appFeatureImages = [
    "https://www.lgdtrade.com/assets/FrontEnd/images/app-feature-mobile-screen-inner1.png",
    "https://www.lgdtrade.com/assets/FrontEnd/images/app-feature-mobile-screen-inner2.png",
    "https://www.lgdtrade.com/assets/FrontEnd/images/app-feature-mobile-screen-inner3.png"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % appFeatureImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter email:", newsletterEmail);
    setNewsletterEmail("");
    setShowNewsletter(false);
  };

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="homepage-wrapper">
        {/* Hero Slider Section */}
        <section className="hero-section">
          <div className="container">
            <div className="hero-grid">
              <div className="hero-content">
                <h1>LGD Diamond Search</h1>
                <p>Search through the largest lab grown diamond's inventory. Make an immediate stone search with any shape, size, color and clarity.</p>
                <div className="hero-buttons">
                  <button className="btn-primary">SEARCH DIAMONDS</button>
                  <Link href="/register" className="btn-outline">SIGN UP</Link>
                </div>
              </div>
              <div className="hero-image">
                <img src="https://www.lgdtrade.com/assets/FrontEnd/images/bscreen2.png" alt="laptop screen" />
              </div>
            </div>
          </div>
          <div className="app-download-bar">
            <h5>Download the app</h5>
            <div className="app-links">
              <a href="https://play.google.com/store/apps/details?id=diamond.lgd.labgrown" target="_blank" rel="noopener noreferrer">
                <img src="https://www.lgdtrade.com/assets/FrontEnd/images/playstore-icon.png" alt="google play" />
                <span>Available on <br /> Google Play</span>
              </a>
              <a href="https://itunes.apple.com/us/app/lgd-trade/id1448347201?mt=8&ign-mpt=uo%3D4" target="_blank" rel="noopener noreferrer">
                <img src="https://www.lgdtrade.com/assets/FrontEnd/images/apple-icon.png" alt="app store" />
                <span>Available on <br /> App Store</span>
              </a>
            </div>
          </div>
        </section>

        {/* What is LGDTrade Section */}
        <section className="what-is-section">
          <div className="container">
            <div className="section-header">
              <h2>What is LGDTrade.com</h2>
              <p>LGD Trade is the most trusted diamond trading platform for lab grown diamonds. We bring licensed traders and retailors together at one place from all around the world. Thousands of buyers and traders visit LGD trade daily for their diamond requirements. We have a constantly changing certified lab grown diamonds inventory for immediate purchase.</p>
            </div>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">
                  <img src="https://www.lgdtrade.com/assets/FrontEnd/images/what-is-lgd-trade-icon1.png" alt="icon" />
                </div>
                <p>It is one of the largest diamond business trade platform globally</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <img src="https://www.lgdtrade.com/assets/FrontEnd/images/what-is-lgd-trade-icon2.png" alt="icon" />
                </div>
                <p>The smartest market place for lab grown diamonds.</p>
              </div>
              <div className="feature-card">
                <div className="feature-icon">
                  <img src="https://www.lgdtrade.com/assets/FrontEnd/images/what-is-lgd-trade-icon3.png" alt="icon" />
                </div>
                <p>A platform where buyers and sellers connect with each other conveniently.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Buyer & Seller Section */}
        <section className="pricing-section">
          <div className="container">
            <div className="section-header">
              <h2>Become Diamond Buyer & Seller</h2>
              <p>Join the largest trading marketplace of lab grown diamond! LGD has the membership plan to best suit your needs. Choose the right membership plan and join us today!</p>
            </div>
            <div className="pricing-grid">
              {/* Buyer Card */}
              <div className="pricing-card">
                <div className="pricing-header">
                  <img src="https://www.lgdtrade.com/assets/FrontEnd/images/plan-diamond.png" alt="diamond" />
                  <h3>Diamond Buyer</h3>
                </div>
                <div className="pricing-features">
                  <p>As a diamond buyer you are entitled to do following</p>
                  <ul>
                    <li><i className="fas fa-check"></i>Search for diamond</li>
                    <li><i className="fas fa-check"></i>Contact seller</li>
                    <li><i className="fas fa-check"></i>Get the basic price and availability information</li>
                    <li><i className="fas fa-check"></i>Buy Diamonds</li>
                    <li><i className="fas fa-check"></i>Full inventory access</li>
                  </ul>
                </div>
                <div className="pricing-price">
                  <span className="currency">$</span>50<span className="period">/mo</span>
                </div>
                <button className="pricing-btn">Create Account</button>
              </div>

              {/* Seller Card */}
              <div className="pricing-card featured">
                <div className="pricing-header">
                  <img src="https://www.lgdtrade.com/assets/FrontEnd/images/plan-diamond.png" alt="diamond" />
                  <h3>Diamond Seller</h3>
                </div>
                <div className="pricing-features">
                  <p>As a diamond seller you are entitled to do following</p>
                  <ul>
                    <li><i className="fas fa-check"></i>Upload Inventory</li>
                    <li><i className="fas fa-check"></i>Search for diamonds</li>
                    <li><i className="fas fa-check"></i>Contact Buyer</li>
                    <li><i className="fas fa-check"></i>Make an enquiry</li>
                    <li><i className="fas fa-check"></i>Buy & Sell diamond</li>
                  </ul>
                </div>
                <div className="pricing-price">
                  <span className="currency">$</span>80<span className="period">/mo</span>
                </div>
                <button className="pricing-btn">Create Account</button>
              </div>
            </div>
          </div>
        </section>

        {/* Advertise Section */}
        <section className="advertise-section">
          <div className="container">
            <img className="desktop-ad" src="https://www.lgdtrade.com/assets/FrontEnd/images/advertise.png" alt="advertise" />
            <img className="mobile-ad" src="https://www.lgdtrade.com/assets/FrontEnd/images/advertise2.png" alt="advertise mobile" />
          </div>
        </section>

        {/* Clients Section */}
        <section className="clients-section">
          <div className="container">
            <div className="section-header">
              <h2>Our Proud Members</h2>
            </div>
          </div>
          <div className="clients-slider">
            <div className="slider-track">
              {[...clientLogos, ...clientLogos].map((logo, idx) => (
                <div key={idx} className="slide">
                  <img src={logo.src} alt={logo.alt} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* App Features Section */}
        <section className="app-features-section">
          <div className="container">
            <div className="app-features-grid">
              <div className="features-list">
                {appFeatures.map((feature) => (
                  <div key={feature.id} className="feature-item">
                    <div className="feature-icon-circle">
                      <i className={feature.icon}></i>
                    </div>
                    <div className="feature-text">
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="app-mockup">
                <div className="mockup-screen">
                  <img src={appFeatureImages[currentImageIndex]} alt="app screen" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer Download Section */}
        <section className="footer-download-section">
          <div className="container">
            <div className="app-download-bar">
              <h5>Download the App</h5>
              <div className="app-links">
                <a href="https://play.google.com/store/apps/details?id=diamond.lgd.labgrown" target="_blank" rel="noopener noreferrer">
                  <img src="https://www.lgdtrade.com/assets/FrontEnd/images/playstore-icon.png" alt="google play" />
                  <span>Available on <br /> Google Play</span>
                </a>
                <a href="https://itunes.apple.com/us/app/lgd-trade/id1448347201?mt=8&ign-mpt=uo%3D4" target="_blank" rel="noopener noreferrer">
                  <img src="https://www.lgdtrade.com/assets/FrontEnd/images/apple-icon.png" alt="app store" />
                  <span>Available on <br /> App Store</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter Modal */}
        {showNewsletter && (
          <div className="modal-overlay" onClick={() => setShowNewsletter(false)}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setShowNewsletter(false)}>×</button>
              <div className="modal-content">
                <p className="modal-subtitle">Subscribe to</p>
                <h3>OUR NEWSLETTER..!</h3>
                <div className="modal-image">
                  <img src="https://www.lgdtrade.com/assets/FrontEnd/images/newsletter-img.png" alt="newsletter" />
                </div>
                <p className="modal-text">Join our mailing list to receive the latest news and updates from out team.</p>
                <form onSubmit={handleNewsletterSubmit} className="newsletter-form">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                  />
                  <button type="submit">SUBSCRIBE NOW..!</button>
                </form>
                <p className="modal-footer-text" onClick={() => setShowNewsletter(false)}>No thank you i don't want to see this offer any more</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        /* Hero Section */
        .hero-section {
          background: linear-gradient(135deg, #0a2e1f 0%, #1a4a35 100%);
          padding: 80px 0 120px;
          position: relative;
          overflow: hidden;
        }

        .hero-grid {
          display: flex;
          align-items: center;
          gap: 50px;
          flex-wrap: wrap;
        }

        .hero-content {
          flex: 1;
          color: white;
        }

        .hero-content h1 {
          font-size: 48px;
          font-weight: 700;
          margin-bottom: 20px;
        }

        .hero-content p {
          font-size: 16px;
          line-height: 1.6;
          margin-bottom: 30px;
          opacity: 0.9;
        }

        .hero-buttons {
          display: flex;
          gap: 15px;
          flex-wrap: wrap;
        }

        .btn-primary {
          background: #ff6b35;
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .btn-primary:hover {
          background: #e55a2b;
          transform: translateY(-2px);
        }

        .btn-outline {
          background: transparent;
          border: 2px solid white;
          color: white;
          padding: 10px 28px;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .btn-outline:hover {
          background: rgba(255,255,255,0.1);
          transform: translateY(-2px);
        }

        .hero-image {
          flex: 1;
          text-align: center;
        }

        .hero-image img {
          max-width: 100%;
          height: auto;
        }

        .app-download-bar {
          position: absolute;
          bottom: 20px;
          left: 0;
          right: 0;
          text-align: center;
          color: white;
        }

        .app-download-bar h5 {
          font-size: 14px;
          margin-bottom: 10px;
        }

        .app-links {
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        .app-links a {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,0.2);
          padding: 8px 15px;
          border-radius: 50px;
          color: white;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .app-links a:hover {
          background: rgba(255,255,255,0.3);
        }

        .app-links a img {
          width: 25px;
          height: 25px;
        }

        /* Section Header */
        .section-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .section-header h2 {
          font-size: 32px;
          font-weight: 700;
          color: #1a4a35;
          position: relative;
          display: inline-block;
          padding-bottom: 15px;
        }

        .section-header h2:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 3px;
          background: #ff6b35;
        }

        .section-header p {
          color: #666;
          max-width: 800px;
          margin: 20px auto 0;
          line-height: 1.6;
        }

        /* What Is Section */
        .what-is-section {
          padding: 80px 0;
          background: #f8f9fa;
        }

        .features-grid {
          display: flex;
          gap: 30px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .feature-card {
          flex: 1;
          min-width: 280px;
          text-align: center;
          padding: 40px 20px;
          background: white;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .feature-icon img {
          width: 70px;
          height: 70px;
          margin-bottom: 20px;
        }

        .feature-card p {
          font-size: 16px;
          color: #555;
          line-height: 1.5;
        }

        /* Pricing Section */
        .pricing-section {
          padding: 80px 0;
          background: white;
        }

        .pricing-grid {
          display: flex;
          gap: 30px;
          flex-wrap: wrap;
          justify-content: center;
        }

        .pricing-card {
          flex: 1;
          min-width: 320px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          overflow: hidden;
          transition: all 0.3s ease;
        }

        .pricing-card:hover {
          transform: translateY(-10px);
        }

        .pricing-card.featured {
          transform: scale(1.02);
        }

        .pricing-header {
          background: linear-gradient(135deg, #1a4a35, #0a2e1f);
          padding: 40px;
          text-align: center;
          color: white;
        }

        .pricing-header img {
          width: 60px;
          margin-bottom: 15px;
        }

        .pricing-header h3 {
          font-size: 24px;
          margin: 0;
        }

        .pricing-features {
          padding: 30px;
        }

        .pricing-features p {
          color: #666;
          margin-bottom: 20px;
          font-weight: 500;
        }

        .pricing-features ul {
          list-style: none;
          padding: 0;
        }

        .pricing-features li {
          padding: 10px 0;
          color: #555;
        }

        .pricing-features li i {
          color: #28a745;
          margin-right: 10px;
        }

        .pricing-price {
          text-align: center;
          padding: 20px;
          border-top: 1px solid #eee;
          border-bottom: 1px solid #eee;
          font-size: 48px;
          font-weight: 700;
          color: #ff6b35;
        }

        .pricing-price .currency {
          font-size: 24px;
          vertical-align: top;
        }

        .pricing-price .period {
          font-size: 16px;
          color: #999;
          font-weight: normal;
        }

        .pricing-btn {
          display: block;
          width: calc(100% - 60px);
          margin: 30px;
          padding: 12px;
          background: #ff6b35;
          color: white;
          border: none;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .pricing-btn:hover {
          background: #e55a2b;
        }

        /* Advertise Section */
        .advertise-section {
          padding: 40px 0;
          background: #f8f9fa;
        }

        .desktop-ad {
          display: block;
          width: 100%;
          height: auto;
        }

        .mobile-ad {
          display: none;
          width: 100%;
          height: auto;
        }

        /* Clients Section */
        .clients-section {
          padding: 80px 0;
          background: white;
          overflow: hidden;
        }

        .clients-slider {
          overflow: hidden;
          position: relative;
          margin-top: 40px;
        }

        .slider-track {
          display: flex;
          animation: scroll 25s linear infinite;
          width: fit-content;
        }

        .slide {
          width: 180px;
          flex-shrink: 0;
          padding: 20px;
          text-align: center;
        }

        .slide img {
          max-width: 100%;
          height: auto;
          filter: grayscale(100%);
          transition: filter 0.3s ease;
        }

        .slide img:hover {
          filter: grayscale(0%);
        }

        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        /* App Features Section */
        .app-features-section {
          padding: 80px 0;
          background: linear-gradient(135deg, #1a4a35, #0a2e1f);
          color: white;
        }

        .app-features-grid {
          display: flex;
          gap: 50px;
          flex-wrap: wrap;
          align-items: center;
        }

        .features-list {
          flex: 1;
        }

        .feature-item {
          display: flex;
          gap: 20px;
          margin-bottom: 30px;
        }

        .feature-icon-circle {
          width: 70px;
          height: 70px;
          background: rgba(255,255,255,0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .feature-icon-circle i {
          font-size: 30px;
          color: #ff6b35;
        }

        .feature-text h4 {
          font-size: 20px;
          margin-bottom: 10px;
        }

        .feature-text p {
          font-size: 14px;
          opacity: 0.8;
          line-height: 1.5;
        }

        .app-mockup {
          flex: 1;
          text-align: center;
        }

        .mockup-screen img {
          max-width: 80%;
          height: auto;
          animation: fadeIn 0.5s ease;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        /* Footer Download Section */
        .footer-download-section {
          padding: 60px 0;
          background: #1a1a1a;
        }

        .footer-download-section .app-download-bar {
          position: relative;
          color: white;
        }

        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.8);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .modal-container {
          max-width: 450px;
          width: 90%;
          background: white;
          border-radius: 20px;
          position: relative;
          animation: modalFadeIn 0.3s ease;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .modal-close {
          position: absolute;
          right: 15px;
          top: 10px;
          font-size: 28px;
          background: none;
          border: none;
          cursor: pointer;
          z-index: 10;
          color: #999;
        }

        .modal-close:hover {
          color: #333;
        }

        .modal-content {
          text-align: center;
          padding: 40px 30px;
        }

        .modal-subtitle {
          color: #666;
          font-size: 14px;
        }

        .modal-content h3 {
          font-size: 24px;
          color: #1a4a35;
          margin: 10px 0;
        }

        .modal-image img {
          width: 150px;
          margin: 20px 0;
        }

        .modal-text {
          color: #666;
          margin-bottom: 20px;
        }

        .newsletter-form {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .newsletter-form input {
          flex: 1;
          padding: 12px 15px;
          border: 1px solid #ddd;
          border-radius: 50px;
          outline: none;
        }

        .newsletter-form input:focus {
          border-color: #ff6b35;
        }

        .newsletter-form button {
          background: #ff6b35;
          color: white;
          border: none;
          padding: 12px 25px;
          border-radius: 50px;
          cursor: pointer;
          font-weight: 600;
        }

        .newsletter-form button:hover {
          background: #e55a2b;
        }

        .modal-footer-text {
          font-size: 12px;
          color: #999;
          margin-top: 20px;
          cursor: pointer;
        }

        .modal-footer-text:hover {
          color: #ff6b35;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .hero-content h1 {
            font-size: 36px;
          }
          .pricing-card.featured {
            transform: scale(1);
          }
        }

        @media (max-width: 768px) {
          .hero-grid {
            flex-direction: column;
            text-align: center;
          }
          .hero-buttons {
            justify-content: center;
          }
          .hero-section {
            padding: 60px 0 120px;
          }
          .features-grid {
            flex-direction: column;
          }
          .pricing-grid {
            flex-direction: column;
            align-items: center;
          }
          .app-features-grid {
            flex-direction: column;
          }
          .desktop-ad {
            display: none;
          }
          .mobile-ad {
            display: block;
          }
          .slide {
            width: 140px;
          }
          .modal-container {
            width: 95%;
          }
          .newsletter-form {
            flex-direction: column;
          }
          .newsletter-form input,
          .newsletter-form button {
            border-radius: 50px;
          }
        }

        @media (max-width: 480px) {
          .hero-content h1 {
            font-size: 28px;
          }
          .section-header h2 {
            font-size: 24px;
          }
          .pricing-card {
            min-width: 280px;
          }
        }
      `}</style>
    </>
  );
}
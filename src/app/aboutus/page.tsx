"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function AboutPage() {
  const [subscribeEmail, setSubscribeEmail] = useState("");
  const [activeAccordion, setActiveAccordion] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const faqItems = [
    {
      question: "Is a certificate or grading report Vital/Crucial?",
      answer: "Yes, definitely. Whenever you are buying a diamond, one of the first things you should ask the vendor/seller is whether the diamond comes with a certificate. A highly recognized certificate is useful if you plan to sell your diamond anytime in the future."
    },
    {
      question: "How is LGD beneficial to potential buyer? What is the buying pattern?",
      answer: "Buying diamonds using LGD platform is quicker & easier. According to your buying interest LGD will start working for you and expose you only to stones that match your buy request parameters - bringing you closer to your desired stone."
    },
    {
      question: "How to get a LGD Trade account?",
      answer: "To become a LGD member, click on \"Register with us\" on the home page and follow three very easy steps to complete the subscription process."
    },
    {
      question: "How one can make sure a diamond is what the seller say it is?",
      answer: "We suggest you to buy only GIA and AGS graded diamonds. Check the inscription of the diamond to make sure it tallies with the information on the grading report."
    },
    {
      question: "Can we access LGD Trade while away from office/computer?",
      answer: "The LGD trading app is designed to help LGD members trade online anytime, and from anywhere. You can buy and sell as well as see your stock on your mobile devices. It is an easy user-friendly app, keeping you up to date with your trading activities. You have to be a registered member to use it."
    },
    {
      question: "Does LGD support large inventory upload? How to upload stock?",
      answer: "Yes we do have many clients having inventory ranging to thousands of stones. You can do it by clicking on stock upload. To publish your stones for sale you will be directed to a simple upload process where you can upload a file which contains the full list of available stones that you are willing to sell."
    },
    {
      question: "Do you provide any instant support?",
      answer: "Yes we do provide instant support. Our support team is working 24/7. If you have any questions, do not hesitate to contact us."
    },
    {
      question: "I forgot my password, what should I do?",
      answer: "When you sign in to the site/app, click the \"Forgot your password?\" link and enter the email address you used for registration. You will receive an email message with a link for setting a new password."
    }
  ];

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Subscribe email:", subscribeEmail);
    setSubscribeEmail("");
    alert("Thank you for subscribing!");
  };

  const handleAnyQuestions = () => {
    window.location.href = "/contact-us";
  };

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="about-wrapper">
     
     
        {/* Main Content */}
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="common-box about-detail fixed-box">
                <h1 className="about-h1">The Largest &amp; Smartest Marketplace for Lab Grown Diamonds!</h1>
                <p>
                  LGD Trade is a well known name in the lab grown diamond industry. We through our website, connect all the best man made diamond merchants and buyers bring them together on a single global platform to provide amazing buying as well as selling opportunities. <a href="https://www.lgdtrade.com/">LGD Trade</a> is an intelligent marketplace that showcases <a href="https://www.lgdtrade.com/blog/the-types-subtypes-lab-grown-diamonds/">different types of lab grown diamonds,</a> including, but not limited to, natural colored diamonds, <a href="https://www.lgdtrade.com/blog/what-are-hpht-diamond-how-is-making-process/">HPHT diamonds</a> and <a href="https://www.lgdtrade.com/blog/guide-on-cvd-chemical-vapor-deposition-diamonds/">CVD diamonds</a>. We assure you impeccable quality diamonds which contain all atomic values of natural diamonds.
                </p>
                <p>
                  The lab grown diamond merchants can list their diamonds to sell to both the retail and wholesale buyers all across the world. The merchants will receive appropriate price for their diamonds. We sell different types, sizes and shapes of diamonds and you can get buyers for all kinds. All you need to do is register with us and start placing your synthetic diamonds after which you will start receiving bids and order requests. Everything is simplified and can be taken care of by your fingertips. You will also be presented the complete history of diamonds sold, which can be used to devise strategies to increase ROI.
                </p>
                <p>
                  If you are a wholesale or retail lab grown diamond buyer looking for the best synthetic diamonds online, this is the right place for you. We ensure listing only the best man made diamonds on our marketplace. You get access to diamonds of different sizes, types, colors and styles from worldwide merchants. All the listed diamonds at LGD Trade hold all characteristics of a natural diamond and are cultivated without harming nature. All these diamonds are of high quality as we have the best buyer policies to assure you get the best value for money. You can access different categories to find a lab created diamond of your choice. We have a payment protection mechanism to keep your sensitive information safe.
                </p>
                <p>
                  Our marketplace is built with the purpose to provide a smart platform to all lab grown diamond merchants, so they can exhibit and sell their masterpieces easily. At the same time, we thrive to offer a wide variety of lab grown diamond to buyers, so they can get simple to unique synthetic diamonds with ease. As a merchant, you will get the best price for your synthetic diamonds and as buyers you will receive the convenience of buying the best synthetic diamonds online.
                </p>
              </div>
              <img src="https://www.lgdtrade.com/assets/FrontEnd/images/aboutus-banner.jpg" className="img-fluid pt-3" alt="About Us Banner" />
            </div>
          </div>
        </div>

        {/* Achievements Section */}
        <div className="common-box br-0">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="achive-succ-detail">
                  <div className="col-12">
                    <h4 className="common-h4">Our Achievements &amp; Success</h4>
                    <p className="common-p">We are one of the biggest and smartest lab grown diamond marketplaces with highly proactive buyer-seller market in the synthetic diamond industry. Currently, our market place is growing exponentially.</p>
                  </div>
                  <div className="row detail-box-main">
                    <div className="col-12 col-md-6 col-lg-4 col-xl-4 mb-btm-about-thr-scc">
                      <div className="shadow-box my-ac-four-box-main new-whats-is-lgd-trade">
                        <ul>
                          <li>
                            <div className="new-whats-is-lgd-trade-icon">
                              <img src="https://www.lgdtrade.com/assets/FrontEnd/images/what-is-lgd-trade-icon1.png" alt="icon" />
                            </div>
                          </li>
                        </ul>
                        <p>It is one of the Biggest global diamond business trade platforms</p>
                      </div>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4 col-xl-4 mb-btm-about-thr-scc">
                      <div className="shadow-box my-ac-four-box-main new-whats-is-lgd-trade">
                        <ul>
                          <li>
                            <div className="new-whats-is-lgd-trade-icon">
                              <img src="https://www.lgdtrade.com/assets/FrontEnd/images/what-is-lgd-trade-icon2.png" alt="icon" />
                            </div>
                          </li>
                        </ul>
                        <p>The Largest &amp; Smartest marketplace of Lab Grown Diamonds!</p>
                      </div>
                    </div>
                    <div className="col-12 col-md-6 col-lg-4 col-xl-4 mb-btm-about-thr-scc">
                      <div className="shadow-box my-ac-four-box-main new-whats-is-lgd-trade">
                        <ul>
                          <li>
                            <div className="new-whats-is-lgd-trade-icon">
                              <img src="https://www.lgdtrade.com/assets/FrontEnd/images/what-is-lgd-trade-icon3.png" alt="icon" />
                            </div>
                          </li>
                        </ul>
                        <p>The platform where Buyers &amp; Sellers connects each other in a most convenient way</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="gray-bg">
          <div className="container py-5">
            <div className="row">
              <div className="col-12">
                <h4 className="common-h4">Frequently Asked Questions:</h4>
                <p className="common-p">Take a look at some of the frequently asked questions in the minds of our users while trading.</p>
                <p className="common-p">If there's a question you have, you will receive the answer here. In case you could not find your answer, feel free to contact us.</p>
              </div>
              
              {/* Left Column FAQs */}
              <div className="col-12 col-sm-12 col-md-6 mt-4 collapse-panel">
                <div id="accordion" role="tablist">
                  {faqItems.slice(0, 4).map((item, index) => (
                    <div key={index} className="card">
                      <div className="card-header">
                        <a 
                          className={`card-link ${activeAccordion !== index ? 'collapsed' : ''}`} 
                          onClick={() => toggleAccordion(index)}
                        >
                          <span>
                            <i className={`fa ${activeAccordion === index ? 'fa-minus' : 'fa-plus'}`} aria-hidden="true"></i>
                          </span>
                          {item.question}
                        </a>
                      </div>
                      <div 
                        id={`collapse${index}`} 
                        className={`collapse ${activeAccordion === index ? 'show' : ''}`}
                        data-parent="#accordion"
                      >
                        <div className="card-body">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column FAQs */}
              <div className="col-12 col-sm-12 col-md-6 mt-4 collapse-panel">
                <div id="accordion1" role="tablist">
                  {faqItems.slice(4, 8).map((item, index) => (
                    <div key={index + 4} className="card">
                      <div className="card-header">
                        <a 
                          className={`card-link ${activeAccordion !== index + 4 ? 'collapsed' : ''}`} 
                          onClick={() => toggleAccordion(index + 4)}
                        >
                          <span>
                            <i className={`fa ${activeAccordion === index + 4 ? 'fa-minus' : 'fa-plus'}`} aria-hidden="true"></i>
                          </span>
                          {item.question}
                        </a>
                      </div>
                      <div 
                        id={`collapse${index + 4}`} 
                        className={`collapse ${activeAccordion === index + 4 ? 'show' : ''}`}
                        data-parent="#accordion1"
                      >
                        <div className="card-body">
                          {item.answer}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-12 text-center mt-4">
                <button type="button" className="btn common-btn" onClick={handleAnyQuestions}>
                  Any Questions
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Subscribe Section */}
        <div className="common-box subscribe-sec br-0">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h4 className="common-h4">Update Your Marketing Resources</h4>
                <p className="common-p">To get the most out of diamond industry, subscribe here:</p>
                <p className="common-p">We deliver all important market updates, news and event notifications straight in your inbox to always keep you up with the business.</p>
              </div>
              <form id="SubscribeForm" className="col-12" onSubmit={handleSubscribe}>
                <div className="col-12 d-flex justify-content-center pt-4">
                  <input 
                    type="email" 
                    maxLength={40} 
                    id="Email" 
                    name="Email" 
                    placeholder="Enter your Email" 
                    required 
                    className="form-control"
                    value={subscribeEmail}
                    onChange={(e) => setSubscribeEmail(e.target.value)}
                  />
                  <button type="submit" id="subscribebtn" className="btn">
                    Subscribe Now
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-wrapper {
          width: 100%;
          overflow-x: hidden;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 20px;
        }

        .row {
          display: flex;
          flex-wrap: wrap;
          margin: 0 -15px;
        }

        .col-12 {
          width: 100%;
          padding: 0 15px;
        }

        .col-md-6 {
          flex: 0 0 50%;
          max-width: 50%;
        }

        .col-lg-4, .col-xl-4 {
          flex: 0 0 33.333%;
          max-width: 33.333%;
        }

        .mr-top {
          margin-top: 0;
        }

        /* Breadcrumb Header */
        .breadcrumb-headding {
          background: linear-gradient(135deg, #0a2e1f 0%, #1a4a35 100%);
          padding: 60px 0;
          text-align: center;
        }

        .breadcrumb-headding h6 {
          color: white;
          font-size: 36px;
          font-weight: 700;
          margin: 0;
          letter-spacing: 2px;
        }

        /* Common Box */
        .common-box {
          padding: 50px 0;
        }

        .br-0 {
          border-radius: 0;
        }

        .fixed-box {
          background: #fff;
        }

        .about-detail {
          background: #fff;
        }

        .about-h1 {
          font-size: 28px;
          font-weight: 700;
          color: #1a4a35;
          margin-bottom: 20px;
        }

        .common-p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 20px;
          font-size: 16px;
        }

        .common-p a {
          color: #ff6b35;
          text-decoration: none;
        }

        .common-p a:hover {
          text-decoration: underline;
        }

        .img-fluid {
          max-width: 100%;
          height: auto;
        }

        .pt-3 {
          padding-top: 15px;
        }

        /* Achievements Section */
        .common-h4 {
          font-size: 28px;
          font-weight: 700;
          color: #1a4a35;
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 15px;
        }

        .common-h4:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 60px;
          height: 3px;
          background: #ff6b35;
        }

        .detail-box-main {
          margin-top: 30px;
        }

        .mb-btm-about-thr-scc {
          margin-bottom: 20px;
        }

        .shadow-box {
          background: white;
          border-radius: 15px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
          transition: all 0.3s ease;
          height: 100%;
        }

        .shadow-box:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .new-whats-is-lgd-trade {
          text-align: center;
          padding: 30px 20px;
        }

        .new-whats-is-lgd-trade-icon img {
          width: 70px;
          height: 70px;
          margin-bottom: 20px;
        }

        .new-whats-is-lgd-trade p {
          font-size: 16px;
          color: #555;
          line-height: 1.5;
        }

        /* FAQ Section */
        .gray-bg {
          background: #f8f9fa;
          padding: 40px 0;
        }

        .py-5 {
          padding-top: 40px;
          padding-bottom: 40px;
        }

        .card {
          background: white;
          border-radius: 10px;
          margin-bottom: 15px;
          border: 1px solid #eee;
          overflow: hidden;
        }

        .card-header {
          padding: 0;
          background: white;
        }

        .card-link {
          display: block;
          padding: 18px 20px;
          color: #333;
          font-weight: 600;
          text-decoration: none;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .card-link:hover {
          background: #f9f9f9;
        }

        .card-link span {
          margin-right: 12px;
          color: #ff6b35;
        }

        .card-link .fa-plus,
        .card-link .fa-minus {
          font-size: 12px;
        }

        .collapse {
          display: none;
        }

        .collapse.show {
          display: block;
        }

        .card-body {
          padding: 20px;
          border-top: 1px solid #eee;
          color: #666;
          line-height: 1.6;
        }

        .text-center {
          text-align: center;
        }

        .mt-4 {
          margin-top: 20px;
        }

        /* Subscribe Section */
        .subscribe-sec {
          background: white;
        }

        .d-flex {
          display: flex;
        }

        .justify-content-center {
          justify-content: center;
        }

        .form-control {
          width: 300px;
          padding: 12px 15px;
          border: 1px solid #ddd;
          border-radius: 8px 0 0 8px;
          font-size: 14px;
          outline: none;
        }

        .form-control:focus {
          border-color: #ff6b35;
        }

        #subscribebtn {
          background: #ff6b35;
          color: white;
          border: none;
          padding: 12px 25px;
          border-radius: 0 8px 8px 0;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        #subscribebtn:hover {
          background: #e55a2b;
        }

        .common-btn {
          background: #ff6b35;
          color: white;
          border: none;
          padding: 12px 30px;
          border-radius: 50px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 14px;
        }

        .common-btn:hover {
          background: #e55a2b;
          transform: translateY(-2px);
        }

        /* Responsive */
        @media (max-width: 992px) {
          .col-lg-4, .col-xl-4 {
            flex: 0 0 50%;
            max-width: 50%;
          }
        }

        @media (max-width: 768px) {
          .breadcrumb-headding {
            padding: 40px 0;
          }
          .breadcrumb-headding h6 {
            font-size: 28px;
          }
          .about-h1 {
            font-size: 24px;
          }
          .common-h4 {
            font-size: 24px;
          }
          .col-md-6 {
            flex: 0 0 100%;
            max-width: 100%;
          }
          .col-lg-4, .col-xl-4 {
            flex: 0 0 100%;
            max-width: 100%;
          }
          .d-flex {
            flex-direction: column;
            align-items: center;
          }
          .form-control {
            width: 100%;
            border-radius: 8px;
            margin-bottom: 10px;
          }
          #subscribebtn {
            border-radius: 8px;
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .breadcrumb-headding h6 {
            font-size: 24px;
          }
          .about-h1 {
            font-size: 20px;
          }
          .common-h4 {
            font-size: 20px;
          }
          .common-p {
            font-size: 14px;
          }
          .card-link {
            font-size: 14px;
            padding: 15px;
          }
        }
      `}</style>
    </>
  );
}
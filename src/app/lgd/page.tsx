"use client";

import React, { useState } from 'react';

export default function WhyLGDPage() {
  const [newsletterEmail, setNewsletterEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter email:", newsletterEmail);
    setNewsletterEmail("");
  };

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="why-lgd-wrapper">
        
        
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="common-box fixed-box">
                <h1 className="common-h4 pt-3 whylgd-h1">Why LGD TRADE</h1>
                <p className="common-p">LGD Trade is one of the biggest global diamond business trade platforms. It connects the buyers and sellers in the most convenient way, so they can find the best deals in lab created diamond industry. There are various reasons you must be part of this synthetic diamond online market.</p>
                
                <div className="privacy-whylgd-detail">
                  <h5>1. Commission Free Trading</h5>
                  <p className="common-p">Anyone can register on this man made diamonds platform for an affordable price. Once you are registered, you can trade and buy the synthetic diamonds online without getting worried about any commission structure. We provide absolute commission free trading for all global lab created diamonds.</p>
                  
                  <h5>2. All Types Of Man Made Diamonds Available</h5>
                  <p className="common-p">We have connected the diamond experts and merchants from each nook and corner of the world that brings a wide variety of man made diamonds for you. From solitaire to different shaped diamonds; from pure white to natural colored diamonds and from CVD diamonds to HPHT diamonds; you will find a wide array of choices to select from. We also offer retail and wholesale buying and selling opportunities.</p>
                  
                  <h5>3. Competitive Rates</h5>
                  <p className="common-p">Our platform offers buying and bidding facilities to provide the opportunity to buy the best synthetic diamonds online. Different merchants have different rates, but you will definitely find the one that fits in your budget and choice because of wider reach and options.</p>
                  
                  <h5>4. Increase Business And Networking Opportunities</h5>
                  <p className="common-p">We thrive to bridge the gap between buyers and sellers in the lab created diamond industry by providing all possible ways to connect with dealers from all across the planet. You can grab the opportunity of connecting with as many best synthetic diamond merchants as you want to. There is no limit on the number of connections or bids for anyone. You can also advertise your CVD and/or HPHT diamonds to increase business and brand advocacy.</p>
                  
                  <h5>5. Analytics And Reports</h5>
                  <p className="common-p">The LGD Trade provides extensive analytics data and historic reports of your transactions. These reports and analytical data are really important in increasing your business revenue. It provides intelligent information such as, which type, size or style diamonds are bringing more business. It can provide the required base to devise better business strategy.</p>
                  
                  <h5>6. Safe And Easy</h5>
                  <p className="common-p">We, at LGD Trade, thrive to provide the best man made diamonds trading platform at a global level. Thus, we have integrated all required provisions and policies to assure a win-win situation for both, buyers and sellers. Our platform is absolutely safe to use. At the same time, it is designed in a way that any non-technical person can use it with ease to perform all required operations to increase business.</p>

                  <p className="common-p" style={{ marginLeft: "29%" }}>Join the platform today to increase your reach and business.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .why-lgd-wrapper {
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

        .fixed-box {
          background: #fff;
        }

        .whylgd-h1 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a4a35;
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 15px;
        }

        .whylgd-h1:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 60px;
          height: 3px;
          background: #ff6b35;
        }

        .common-p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 20px;
          font-size: 16px;
        }

        .privacy-whylgd-detail {
          margin-top: 30px;
        }

        .privacy-whylgd-detail h5 {
          font-size: 20px;
          font-weight: 700;
          color: #1a4a35;
          margin: 30px 0 15px 0;
        }

        .privacy-whylgd-detail h5:first-of-type {
          margin-top: 0;
        }

        /* Responsive */
        @media (max-width: 768px) {
          .breadcrumb-headding {
            padding: 40px 0;
          }

          .breadcrumb-headding h6 {
            font-size: 28px;
          }

          .whylgd-h1 {
            font-size: 1.25rem;
          }

          .privacy-whylgd-detail h5 {
            font-size: 18px;
          }

          .common-p {
            font-size: 14px;
          }

          .privacy-whylgd-detail p.common-p[style*="margin-left"] {
            margin-left: 0 !important;
            text-align: center;
          }
        }

        @media (max-width: 480px) {
          .breadcrumb-headding h6 {
            font-size: 24px;
          }

          .whylgd-h1 {
            font-size: 1.125rem;
          }

          .privacy-whylgd-detail h5 {
            font-size: 16px;
          }
        }
      `}</style>
    </>
  );
}
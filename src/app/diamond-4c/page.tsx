"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Diamond4CPage() {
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

      <div className="diamond-page-wrapper">
        
        
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="common-box about-detail fixed-box">
                {/* Diamond 4C Header */}
                <div className="diamond-heading-fc">
                  <h1 className="diamond4c-h1">The 4'Cs of Diamond</h1>
                  <div className="about-detail">
                    <p>Buying a diamond does not have to be an uncomfortable experience. This LGD Guide is designed to give you the information you need to properly evaluate diamond quality and value with confidence. It explains the 4Cs of Diamonds - Cut, Color, Clarity, and Carat Weight - the most important characteristics to understand when making a purchase.</p>
                  </div>

                  {/* Carat Weight Images */}
                  <div className="row m-0">
                    <div className="col col-md-6 col-lg-3">
                      <div className="diamond-carat-box">
                        <img src="https://www.lgdtrade.com/assets/FrontEnd/images/025-Carat-img.png" alt="0.25 Carat" />
                      </div>
                      <div className="diamond-carat-info">
                        <h6>0.25 Carat</h6>
                        <h6>4.1 mm</h6>
                      </div>
                    </div>
                    <div className="col col-md-6 col-lg-3">
                      <div className="diamond-carat-box">
                        <img src="https://www.lgdtrade.com/assets/FrontEnd/images/050-Carat-img.png" alt="0.50 Carat" />
                      </div>
                      <div className="diamond-carat-info">
                        <h6>0.50 Carat</h6>
                        <h6>5.0 mm</h6>
                      </div>
                    </div>
                    <div className="col col-md-6 col-lg-3">
                      <div className="diamond-carat-box">
                        <img src="https://www.lgdtrade.com/assets/FrontEnd/images/075-Carat-img.png" alt="0.75 Carat" />
                      </div>
                      <div className="diamond-carat-info">
                        <h6>0.75 Carat</h6>
                        <h6>5.8 mm</h6>
                      </div>
                    </div>
                    <div className="col col-md-6 col-lg-3">
                      <div className="diamond-carat-box">
                        <img src="https://www.lgdtrade.com/assets/FrontEnd/images/1-Carat-img.png" alt="1.00 Carat" />
                      </div>
                      <div className="diamond-carat-info">
                        <h6>1.00 Carat</h6>
                        <h6>6.5 mm</h6>
                      </div>
                    </div>
                    <div className="col col-md-6 col-lg-3">
                      <div className="diamond-carat-box">
                        <img src="https://www.lgdtrade.com/assets/FrontEnd/images/1-5-Carat-img.png" alt="1.50 Carat" />
                      </div>
                      <div className="diamond-carat-info">
                        <h6>1.50 Carat</h6>
                        <h6>7.4 mm</h6>
                      </div>
                    </div>
                    <div className="col col-md-6 col-lg-3">
                      <div className="diamond-carat-box">
                        <img src="https://www.lgdtrade.com/assets/FrontEnd/images/2-Carat-img.png" alt="2.00 Carat" />
                      </div>
                      <div className="diamond-carat-info">
                        <h6>2.00 Carat</h6>
                        <h6>8.2 mm</h6>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Carat Weight Section */}
                <div className="col-12 mb-4">
                  <div className="dim-carat-weight">
                    <h5>The Carat Weight</h5>
                    <p>The word carat derives from the word carob, a Mediterranean seed, which has an extremely consistent weight for measuring. The greater the carat weight, the rarer, and more valuable the diamond becomes. Five metric carats weighs exactly 1 gram.</p>
                    <p>Some people want the largest diamond possible. If size is a priority, we at LGD Trade can help you classify the proper cut, color and clarity to fit your budget economically, and fit your jewelry beautifully. Each ring has different size constraints based on its size and the type of setting. Prong settings can be manipulated to fit virtually any size diamond, but tension-set diamonds and bezel set diamonds have more limitations on size.</p>
                  </div>
                  <div className="dim-carat-weight-img carat-weight-img">
                    <div className="row mr-0 ml-0 mt-4">
                      <div className="col-12 col-md">
                        <img src="https://www.lgdtrade.com/assets/FrontEnd/images/too-shallow-img.png" alt="Too Shallow" />
                        <div className="diamond-carat-info">
                          <h6>Too Shallow</h6>
                        </div>
                      </div>
                      <div className="col-12 col-md">
                        <img src="https://www.lgdtrade.com/assets/FrontEnd/images/ideal-cut-img.png" alt="Ideal Cut" />
                        <div className="diamond-carat-info">
                          <h6>Ideal Cut</h6>
                        </div>
                      </div>
                      <div className="col-12 col-md offset-md-3 offset-lg-0">
                        <img src="https://www.lgdtrade.com/assets/FrontEnd/images/too-deep-img.png" alt="Too Deep" />
                        <div className="diamond-carat-info">
                          <h6>Too Deep</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cut Section */}
                <div className="col-12 mb-4">
                  <div className="dim-carat-weight">
                    <h5>The Cut</h5>
                    <p>The true definition of cut is the quality of the proportions and symmetry of the diamond. Your diamonds proportions make a vast difference on how brightly your diamond shines. An 'ideal cut' diamond is one that allows the maximum amount of light to return through the top of the diamond, which takes into consideration the depth, table size, crown height, angle, girdle thickness and more. Our diamond professionals will be happy to assist you in selecting the best diamond cut.</p>
                    <p>After a rough diamond is mined, it is evaluated to determine its best possible cut, in order to maintain the maximum clarity, color, and carat weight. The term 'cut' is often confused with diamond 'shape , such as round brilliant or princess cut.</p>
                  </div>
                  <div className="dim-carat-weight-img">
                    <div className="row mr-0 ml-0 mt-4">
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/dim-color-img-1.png" alt="D Color" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>D</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/dim-color-img-2.png" alt="E-F Color" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>E-F</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/dim-color-img-3.png" alt="G-J Color" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>G-J</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/dim-color-img-4.png" alt="K-M Color" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>K-M</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/dim-color-img-5.png" alt="N-R Color" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>N-R</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/dim-color-img-6.png" alt="S-Z Color" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>S-Z</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Color Section */}
                <div className="col-12">
                  <div className="dim-carat-weight">
                    <h5>The Color</h5>
                    <p>Diamonds range from colorless to yellow or light brown, and are sometimes found in a spectrum of fancy colors, including yellow, blue, and even red diamonds. The less color, the rarer the diamond.</p>
                    <ul className="dimcolor-list">
                      <li>D - Colorless</li>
                      <li>E-F - Colorless</li>
                      <li>G-J - Near Colorless</li>
                      <li>K-M - Faint Yellow</li>
                      <li>N-R - Very Light Yellow</li>
                      <li>S-Z - Light Yellow</li>
                    </ul>
                    <p>After 'Z' on the color scale, diamonds become fancy yellow.</p>
                  </div>
                  <div className="dim-carat-weight-img">
                    <div className="row mr-0 ml-0 mt-4">
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/colo-flat-img.png" alt="F-IF Clarity" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>F-IF</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/colo-flat-img.png" alt="VVS1-VVS2 Clarity" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>VVS1-VVS2</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/colo-flat-img.png" alt="VS1-VS2 Clarity" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>VS1-VS2</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/colo-flat-img.png" alt="SI1-SI2 Clarity" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>SI1-SI2</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/colo-flat-img.png" alt="I1 Clarity" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>I1</h6>
                        </div>
                      </div>
                      <div className="col col-md-6 col-lg-3">
                        <div className="diamond-carat-box">
                          <img src="https://www.lgdtrade.com/assets/FrontEnd/images/colo-flat-img.png" alt="I2-I3 Clarity" />
                        </div>
                        <div className="diamond-carat-info">
                          <h6>I2-I3</h6>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clarity Section */}
                <div className="col-12">
                  <div className="dim-carat-weight">
                    <h5>The Clarity</h5>
                    <p>Diamonds are composed of mostly carbon. During the heating process, other elements become trapped inside, giving each diamond its own unique fingerprint. These inclusions help identify the clarity of your diamond.</p>
                    <ul className="dimcolor-list">
                      <li>F - No inclusions or blemishes are visible to a skilled grader.</li>
                      <li>VVS1-VVS2 - Inclusions are difficult for a skilled grader to see.</li>
                      <li>VS1-VS2 - Inclusions are clearly visible but can be characterized as minor.</li>
                      <li>SI1-SI2 - Inclusions are noticeable to a skilled grader.</li>
                      <li>I1-I3 - Inclusions are obvious and may affect transparency and brilliance.</li>
                    </ul>
                    <p>*All diamonds are viewed through a 10x magnification lens by diamond graders. *</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .diamond-page-wrapper {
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

        .col {
          flex: 1 0 0%;
          padding: 0 15px;
        }

        .col-md-6 {
          flex: 0 0 50%;
          max-width: 50%;
        }

        .col-lg-3 {
          flex: 0 0 25%;
          max-width: 25%;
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

        /* Diamond 4C Heading */
        .diamond-heading-fc {
          text-align: center;
        }

        .diamond4c-h1 {
          font-size: 36px;
          font-weight: 700;
          color: #1a4a35;
          margin-bottom: 30px;
        }

        .about-detail p {
          color: #666;
          line-height: 1.8;
          max-width: 900px;
          margin: 0 auto 40px;
          font-size: 16px;
        }

        /* Carat Boxes */
        .diamond-carat-box {
          background: #f8f9fa;
          border-radius: 15px;
          padding: 20px;
          text-align: center;
          transition: all 0.3s ease;
          margin-bottom: 15px;
        }

        .diamond-carat-box:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        }

        .diamond-carat-box img {
          max-width: 100%;
          height: auto;
        }

        .diamond-carat-info {
          text-align: center;
          margin-bottom: 25px;
        }

        .diamond-carat-info h6 {
          font-size: 16px;
          font-weight: 600;
          color: #333;
          margin: 5px 0;
        }

        /* Carat Weight Section */
        .dim-carat-weight {
          margin: 30px 0;
        }

        .dim-carat-weight h5 {
          font-size: 24px;
          font-weight: 700;
          color: #1a4a35;
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 10px;
        }

        .dim-carat-weight h5:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 60px;
          height: 3px;
          background: #ff6b35;
        }

        .dim-carat-weight p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 20px;
        }

        .dim-carat-weight-img {
          margin-top: 20px;
        }

        .dim-carat-weight-img img {
          max-width: 100%;
          height: auto;
          border-radius: 10px;
        }

        .carat-weight-img .col-md {
          text-align: center;
        }

        .offset-md-3 {
          margin-left: 25%;
        }

        .offset-lg-0 {
          margin-left: 0;
        }

        /* Color List */
        .dimcolor-list {
          list-style: none;
          padding: 0;
          margin: 20px 0;
        }

        .dimcolor-list li {
          padding: 8px 0;
          color: #555;
          font-size: 16px;
          position: relative;
          padding-left: 20px;
        }

        .dimcolor-list li:before {
          content: '•';
          color: #ff6b35;
          font-size: 18px;
          position: absolute;
          left: 0;
          top: 6px;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .col-lg-3 {
            flex: 0 0 33.333%;
            max-width: 33.333%;
          }
        }

        @media (max-width: 768px) {
          .breadcrumb-headding h6 {
            font-size: 28px;
          }

          .diamond4c-h1 {
            font-size: 28px;
          }

          .col-md-6 {
            flex: 0 0 100%;
            max-width: 100%;
          }

          .col-lg-3 {
            flex: 0 0 50%;
            max-width: 50%;
          }

          .dim-carat-weight h5 {
            font-size: 20px;
          }

          .offset-md-3 {
            margin-left: 0;
          }

          .row {
            margin: 0;
          }

          .col {
            padding: 0 10px;
          }
        }

        @media (max-width: 480px) {
          .col-lg-3 {
            flex: 0 0 100%;
            max-width: 100%;
          }

          .breadcrumb-headding {
            padding: 40px 0;
          }

          .breadcrumb-headding h6 {
            font-size: 24px;
          }

          .diamond4c-h1 {
            font-size: 24px;
          }
        }
      `}</style>
    </>
  );
}
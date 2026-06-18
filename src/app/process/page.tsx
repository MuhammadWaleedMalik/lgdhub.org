"use client";

import React from 'react';
import Link from 'next/link';

export default function ProcessPage() {
  const processSteps = [
    {
      title: "Inspect Diamond Seeds",
      description: "Each seed is made of a repeating lattice of carbon atoms - just like natural diamonds. It's carefully evaluated to ensure they are free of inclusions.",
      image: "https://www.lgdtrade.com/assets/FrontEnd/images/Process1.gif"
    },
    {
      title: "Plant The Seeds On Disk",
      description: "Prepare the surface for growth and place diamond seeds on metal disk usually containing 15-30 diamond seeds.",
      image: "https://www.lgdtrade.com/assets/FrontEnd/images/Process2.gif"
    },
    {
      title: "Placed In The Chamber",
      description: "Inject carbon-rich gases in chamber and excite the gases to an energy level where they form plasma.",
      image: "https://www.lgdtrade.com/assets/FrontEnd/images/Process3.gif"
    },
    {
      title: "Super High Temperature",
      description: "Control chamber pressure and temperature in range of 900-1200 Celcius.",
      image: "https://www.lgdtrade.com/assets/FrontEnd/images/Process4.gif"
    },
    {
      title: "Let It Grow",
      description: "The activated carbon-hydrogen species attaches itself to the seed atom.",
      image: "https://www.lgdtrade.com/assets/FrontEnd/images/Process5.gif"
    },
    {
      title: "See In Action",
      description: "This process repeats itself endlessly for 3-4 weeks to replicate the crystal structure of the diamond seed in three dimensions.",
      image: "https://www.lgdtrade.com/assets/FrontEnd/images/Process6.gif"
    },
    {
      title: "Tightly Monitored",
      description: "Moment where seed crystal reach the desired diamond characteristics, quick removal alert been set to technician.",
      image: "https://www.lgdtrade.com/assets/FrontEnd/images/Process7.gif"
    },
    {
      title: "Ready To Cut & Polish",
      description: "Rough diamonds are removed from the chamber to cut and polish into gems.",
      image: "https://www.lgdtrade.com/assets/FrontEnd/images/Process8.gif"
    }
  ];

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="process-wrapper">
        
        
        {/* Main Content */}
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="common-box fixed-box p-lr">
                <h1 className="common-h4 pt-3 process-h1">PROCESS</h1>
                <p className="common-p">
                  Lab grown diamonds are gaining popularity for many reasons. The lab created diamonds are as beautiful as the natural diamonds and they hold the same characteristics as natural diamonds. Reducing the time of producing diamonds sounds amazing, and it can be done in a highly controlled environment by the experts. <a href="https://www.lgdtrade.com/">LGD Trade,</a> have expertise in selling the best synthetic diamonds. A CVD diamond is made by following the most meticulous process.
                </p>

                <div className="process-main">
                  <h5>Diamond processing plant</h5>
                  <p className="common-p mb-3">Here is the process followed by the traders listed on LGD Trade.com to produce the best man made diamonds:</p>

                  <h5>1. Pick The Best Diamond Seeds And Place It On A Metal Plate</h5>
                  <p className="common-p mb-3">
                    The man made diamond experts handpick the best diamond seeds. The process of picking up the diamond seed needs proficiency in identifying the seeds that can become a fine diamond later. Our experts perform this task with a highly meticulous approach. The selected diamond seeds are then placed on a specifically designed metal disk in a bunch of 15-30 pieces.
                  </p>

                  <h5>2. Put The Metal Plate With Diamond Seeds In The Growth Chamber</h5>
                  <p className="common-p mb-3">
                    The growth chamber, also known as a diamond growing reactor is a highly controlled environment in which the natural conditions of producing diamonds are mimicked. Superheated gases are used that are produced with Chemical Vapor Deposition (CVD) to grow CVD diamonds. A High Pressure High Temperature (HPHT) technique is used to breed HPHT diamonds.
                  </p>

                  <h5>3. Diamonds Grow In A Highly Controlled Environment For Couple Of Weeks</h5>
                  <p className="common-p mb-3">
                    The heat of the diamond growth chamber range between 900 – 1200 Celsius. The diamond seed grows week by week under the controlled environment of different gases, temperature and pressure. As time passes, the diamond grows layer by layer and atom by atom like a natural diamond grows under earth's crust.
                  </p>

                  <h5>4. Remove Raw Diamond From The Growth Chamber</h5>
                  <p className="common-p mb-3">
                    Our technical experts keep monitoring the growth of the diamond seeds. At the moment when they sense the diamond holds the maximum characteristics of a gem and ready for the next step, they remove them from the growth chamber. At this stage, the lab created diamonds are raw diamonds in a cubic shape.
                  </p>

                  <h5>5. Cut And Polish</h5>
                  <p className="common-p mb-3">
                    In a high-tech factory, the rough diamond is polished and also shaped in different shapes such as, round, princess, radiant, cushion, oval, pear, heart, marquise, and more. The final polished and shaped diamond holds the same look and feel as well as the atomic characteristic as a natural diamond.
                  </p>

                  <p className="common-p mb-3">
                    These five step process takes a lot of experience to deliver you the best man made diamonds.
                  </p>

                  {/* Process Steps Grid */}
                  <div className="row">
                    {processSteps.map((step, index) => (
                      <React.Fragment key={index}>
                        <div className="col-12 col-sm-6 col-md-2 d-flex align-items-center justify-content-center pt-5">
                          <img src={step.image} className="img-fluid" alt={`Process Step ${index + 1}`} />
                        </div>
                        <div className="col-12 col-sm-6 col-md-4 pt-5">
                          <h6>{step.title}</h6>
                          <p className="common-p">{step.description}</p>
                        </div>
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .process-wrapper {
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

        .col-sm-6 {
          flex: 0 0 50%;
          max-width: 50%;
        }

        .col-md-2 {
          flex: 0 0 16.666%;
          max-width: 16.666%;
        }

        .col-md-4 {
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

        .fixed-box {
          background: #fff;
        }

        .p-lr {
          padding-left: 20px;
          padding-right: 20px;
        }

        .process-h1 {
          font-size: 1.5rem;
          font-weight: 700;
          color: #1a4a35;
          margin-bottom: 20px;
          position: relative;
          padding-bottom: 15px;
        }

        .process-h1:after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 60px;
          height: 3px;
          background: #ff6b35;
        }

        .common-h4 {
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
          color: #105a42;
          border-bottom: 1px solid #105a42;
          text-decoration: none;
        }

        .common-p a:hover {
          opacity: 0.8;
        }

        .mb-3 {
          margin-bottom: 15px;
        }

        .pt-3 {
          padding-top: 15px;
        }

        .pt-5 {
          padding-top: 30px;
        }

        /* Process Main */
        .process-main h5 {
          font-size: 20px;
          font-weight: 700;
          color: #1a4a35;
          margin: 30px 0 15px 0;
        }

        .process-main h5:first-of-type {
          margin-top: 0;
        }

        .process-main h6 {
          font-size: 18px;
          font-weight: 600;
          color: #333;
          margin-bottom: 10px;
        }

        .img-fluid {
          max-width: 100%;
          height: auto;
        }

        .d-flex {
          display: flex;
        }

        .align-items-center {
          align-items: center;
        }

        .justify-content-center {
          justify-content: center;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .col-md-2 {
            flex: 0 0 25%;
            max-width: 25%;
          }
          .col-md-4 {
            flex: 0 0 75%;
            max-width: 75%;
          }
        }

        @media (max-width: 768px) {
          .breadcrumb-headding {
            padding: 40px 0;
          }
          .breadcrumb-headding h6 {
            font-size: 28px;
          }
          .process-h1 {
            font-size: 1.25rem;
          }
          .common-h4 {
            font-size: 24px;
          }
          .process-main h5 {
            font-size: 18px;
          }
          .process-main h6 {
            font-size: 16px;
          }
          .col-sm-6 {
            flex: 0 0 100%;
            max-width: 100%;
          }
          .col-md-2 {
            flex: 0 0 100%;
            max-width: 100%;
          }
          .col-md-4 {
            flex: 0 0 100%;
            max-width: 100%;
            text-align: center;
          }
          .d-flex {
            justify-content: center;
          }
        }

        @media (max-width: 480px) {
          .breadcrumb-headding h6 {
            font-size: 24px;
          }
          .process-h1 {
            font-size: 1.125rem;
          }
          .common-p {
            font-size: 14px;
          }
          .process-main h5 {
            font-size: 16px;
          }
        }
      `}</style>
    </>
  );
}
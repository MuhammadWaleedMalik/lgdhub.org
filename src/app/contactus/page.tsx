"use client";

import React, { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (formData.phone.length < 10) {
      newErrors.phone = 'Phone number must be at least 10 digits';
    }
    if (!formData.subject.trim()) {
      newErrors.subject = 'Subject is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    let processedValue = value;
    
    if (id === 'Phone') {
      processedValue = value.replace(/[^0-9]/g, '');
    }
    
    setFormData(prev => ({
      ...prev,
      [id === 'Name' ? 'name' : 
       id === 'Email' ? 'email' :
       id === 'Phone' ? 'phone' :
       id === 'Subject' ? 'subject' : 'message']: processedValue
    }));
    
    if (errors[id.toLowerCase()]) {
      setErrors(prev => ({ ...prev, [id.toLowerCase()]: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate API call - replace with actual endpoint
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    console.log('Form submitted:', formData);
    alert('Thank you! Your message has been sent successfully.');
    
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
    setIsSubmitting(false);
  };

  const isNumberKeynum = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const charCode = e.which ? e.which : e.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57) && charCode !== 46 && charCode !== 45) {
      e.preventDefault();
      return false;
    }
    return true;
  };

  return (
    <>
      {/* Font Awesome for icons */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />

      <div className="contact-wrapper">
        {/* Breadcrumb Header */}
        <div className="breadcrumb-headding mr-top">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <h6>CONTACT US</h6>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="aboutus-bg">
          <div className="container">
            <div className="row">
              <div className="col-12">
                <div className="common-box fixed-box">
                  <h4 className="common-h4 pt-3">Contact Us</h4>
                  <p className="common-p">We are here to answer any questions/queries you may have regarding our platform.</p>
                  <p className="common-p">Leave us a message by quickly filling the form and we will take care of the query as soon as possible.</p>
                  
                  <form id="ContactForm" onSubmit={handleSubmit}>
                    <div className="col-12 contact-form">
                      <div className="row justify-content-center">
                        <div className="col-12 col-sm-6 col-md-5">
                          <div className="form-group">
                            <label htmlFor="Name">
                              Name<span className="required-fild">*</span>
                            </label>
                            <input
                              type="text"
                              className={`form-control ${errors.name ? 'error' : ''}`}
                              placeholder="Enter Name"
                              id="Name"
                              name="Name"
                              value={formData.name}
                              onChange={handleChange}
                              required
                            />
                            {errors.name && <span className="error-message">{errors.name}</span>}
                          </div>
                          <div className="form-group">
                            <label htmlFor="Phone">
                              Phone<span className="required-fild">*</span>
                            </label>
                            <input
                              type="tel"
                              onKeyPress={isNumberKeynum}
                              maxLength={20}
                              id="Phone"
                              name="Phone"
                              placeholder="Enter Phone Number"
                              className={`form-control ${errors.phone ? 'error' : ''}`}
                              value={formData.phone}
                              onChange={handleChange}
                              required
                            />
                            {errors.phone && <span className="error-message">{errors.phone}</span>}
                          </div>
                        </div>
                        <div className="col-12 col-sm-6 col-md-5">
                          <div className="form-group">
                            <label htmlFor="Email">
                              Email<span className="required-fild">*</span>
                            </label>
                            <input
                              type="email"
                              id="Email"
                              name="Email"
                              placeholder="Enter Email"
                              className={`form-control ${errors.email ? 'error' : ''}`}
                              value={formData.email}
                              onChange={handleChange}
                              required
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                          </div>
                          <div className="form-group">
                            <label htmlFor="Subject">
                              Subject<span className="required-fild">*</span>
                            </label>
                            <input
                              type="text"
                              id="Subject"
                              name="Subject"
                              placeholder="Enter Subject"
                              className={`form-control ${errors.subject ? 'error' : ''}`}
                              value={formData.subject}
                              onChange={handleChange}
                              required
                            />
                            {errors.subject && <span className="error-message">{errors.subject}</span>}
                          </div>
                        </div>
                        <div className="col-12 col-sm-12 col-md-10">
                          <div className="form-group">
                            <label htmlFor="Message">
                              Message<span className="required-fild">*</span>
                            </label>
                            <textarea
                              id="Message"
                              name="Message"
                              placeholder="Enter Message"
                              className={`form-control ${errors.message ? 'error' : ''}`}
                              rows={5}
                              value={formData.message}
                              onChange={handleChange}
                              required
                            ></textarea>
                            {errors.message && <span className="error-message">{errors.message}</span>}
                          </div>
                        </div>
                        <div className="col-12 col-sm-12 col-md-10 text-right">
                          <button
                            type="submit"
                            id="contactusbtn"
                            className="btn common-btn"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-wrapper {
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

        .col-md-5 {
          flex: 0 0 41.666%;
          max-width: 41.666%;
        }

        .col-md-10 {
          flex: 0 0 83.333%;
          max-width: 83.333%;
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

        /* Contact Section */
        .aboutus-bg {
          background: #f8f9fa;
          padding: 60px 0;
        }

        .common-box {
          background: white;
          border-radius: 15px;
          padding: 40px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.05);
        }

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

        .common-p {
          color: #666;
          line-height: 1.8;
          margin-bottom: 20px;
          font-size: 16px;
        }

        /* Form Styles */
        .contact-form {
          margin-top: 30px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          margin-bottom: 8px;
          font-weight: 600;
          color: #333;
          font-size: 14px;
        }

        .required-fild {
          color: #ff6b35;
          margin-left: 3px;
        }

        .form-control {
          width: 100%;
          padding: 12px 15px;
          border: 1px solid #ddd;
          border-radius: 8px;
          font-size: 14px;
          transition: all 0.3s ease;
          outline: none;
        }

        .form-control:focus {
          border-color: #ff6b35;
          box-shadow: 0 0 0 2px rgba(255,107,53,0.1);
        }

        .form-control.error {
          border-color: #dc3545;
        }

        .error-message {
          color: #dc3545;
          font-size: 12px;
          margin-top: 5px;
          display: block;
        }

        .text-right {
          text-align: right;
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

        .common-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
          transform: none;
        }

        /* Justify Content Center */
        .justify-content-center {
          justify-content: center;
        }

        /* Responsive */
        @media (max-width: 992px) {
          .col-md-5 {
            flex: 0 0 50%;
            max-width: 50%;
          }
          .col-md-10 {
            flex: 0 0 100%;
            max-width: 100%;
          }
        }

        @media (max-width: 768px) {
          .breadcrumb-headding {
            padding: 40px 0;
          }
          .breadcrumb-headding h6 {
            font-size: 28px;
          }
          .common-box {
            padding: 25px;
          }
          .common-h4 {
            font-size: 24px;
          }
          .col-sm-6 {
            flex: 0 0 100%;
            max-width: 100%;
          }
          .col-md-5 {
            flex: 0 0 100%;
            max-width: 100%;
          }
          .text-right {
            text-align: center;
          }
          .common-btn {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .breadcrumb-headding h6 {
            font-size: 24px;
          }
          .common-h4 {
            font-size: 20px;
          }
          .common-p {
            font-size: 14px;
          }
        }
      `}</style>
    </>
  );
}
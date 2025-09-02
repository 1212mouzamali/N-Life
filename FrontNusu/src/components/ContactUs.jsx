import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Faq.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';
import Form from 'react-bootstrap/Form';
import './HeaderOne.css'

const ContactUs = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [contactImages, setContactImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    askName: "",
    askNumber: "",
    askEmail: "",
    askSelect: "",
    askMessage: ""
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/messages`, {
        name: formData.askName,
        number: formData.askNumber,
        email: formData.askEmail,
        subject: formData.askSelect,
        message: formData.askMessage,
      });

      blueToast("Message Sent successfully")
      setFormData({
        askName: "",
        askNumber: "",
        askEmail: "",
        askSelect: "",
        askMessage: ""
      });

    } catch (err) {
     errorToast("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const fetchContactImages = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/contact`);
        // Sort images by their position (0, 1, 2)
        const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
        setContactImages(sortedImages);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching contact images:', err);
        setError('Failed to load banner images');
        setLoading(false);
      }
    };

    fetchContactImages();
  }, []);

  if (loading) {
    return <div>Loading banner images...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div>
      <div className="container my-32 ">
        <ToastContainer/>
        <div className="row">
          <div className="col-lg-8  border shadow-1 pt-16 rounded-start px-24 contact-input-hieght contact-height">
            <p className='register-h mb-13'>Leave a message</p>
            <Form onSubmit={handleSubmit}>
              <div className="row ">
                <div className="col-lg-6 ">
                  <Form.Group className="mb-13">
                    <Form.Label className='privacy-label  label-star'>Fully Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="askName"
                      placeholder="Enter your name"
                      value={formData.askName}
                      onChange={handleInputChange}
                      className='checkout-input'
                    />
                  </Form.Group>
                </div>

                <div className="col-lg-6">
                  <Form.Group className="mb-13">
                    <Form.Label className='privacy-label label-star'>Email address</Form.Label>
                    <Form.Control
                      type="email"
                      name="askEmail"
                      placeholder="Enter your email ID"
                      value={formData.askEmail}
                      onChange={handleInputChange}
                      className='checkout-input'
                    />
                  </Form.Group>
                </div>
                <div className="col-lg-6">
                  <Form.Group className="mb-13">
                    <Form.Label className='privacy-label label-star'>Mobile Number</Form.Label>
                    <Form.Control
                      type="text"
                      name="askNumber"
                      placeholder="Type phone number"
                      value={formData.askNumber}
                      onChange={handleInputChange}
                      className='checkout-input'
                    />
                  </Form.Group>
                </div>
                <div className="col-lg-6">
                  <Form.Group className="mb-13">
                    <Form.Label className='privacy-label label-star'>Subject</Form.Label>
                    <Form.Select
                      name="askSelect"
                      value={formData.askSelect}
                      onChange={handleInputChange}
                    >
                      <option value="" className='checkout-input'>Select Subject</option>
                      <option value="Freezone License">Freezone License</option>
                      <option value="Mainland License">Mainland License</option>
                      <option value="Offshore License">Offshore License</option>
                      <option value="Corporate Tax">Corporate Tax</option>
                      <option value="VAT Registration">VAT Registration</option>
                      <option value="Bank Assistance">Bank Assistance</option>
                      <option value="Golden Visa">Golden Visa</option>
                      <option value="Citizenship">Citizenship</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Website Development">Website & App Development</option>
                      <option value="Social Media Management">Social Media Management</option>
                    </Form.Select>
                  </Form.Group>
                </div>
              </div>

              <Form.Group className="mb-13">
                <Form.Label className='privacy-label label-star'>Your Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={5}
                  name="askMessage"
                  placeholder="Type your message"
                  value={formData.askMessage}
                  onChange={handleInputChange}
                />
              </Form.Group>

              <div>
                <button
                  className='btn bg-color-blue askbtn mt-2'
                  type='submit'
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'SEND MESSAGE'}
                </button>
              </div>
            </Form>
          </div>
          <div className="col-lg-4 bg-light rounded-end contact-height  border d-flex px-0 ">
            <div className='contact-gray w-100'>
              {[0].map((position) => {
                const image = contactImages.find(img => img.position === position);
                return (
                  <div key={position} className="h-100 w-100">
                    {image ? (
                      <img
                        src={`${process.env.REACT_APP_API_BASE_URL}${image.imageUrl}`}
                        alt={` ${position}`}
                        className='img-fluid rounded-end contact-height w-100'
                        style={{ objectFit: 'cover' }}
                      />
                    ) : (
                      <div className='abovedeal-gray h-100 w-100'></div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs;
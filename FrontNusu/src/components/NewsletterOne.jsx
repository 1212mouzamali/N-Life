import React, { useState } from 'react';
import axios from 'axios';
import './HeaderOne.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';
import Nimg from '../Popins/newsletter-img.png';

const NewsletterOne = () => {
    const [email, setEmail] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await axios.post(`${process.env.REACT_APP_API_BASE_URL}/api/subscribe`, { email });
            // alert('Subscribed successfully!');
            blueToast('Subscribed successfully!');
            setEmail('');
        } catch (error) {         
           errorToast('Subscription failed');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="newsletter">
            <div className="container-fluid w-fluid pt-20 my-10">
                <ToastContainer/>
                <div className="newsletter-box position-relative rounded-16 flex-align gap-16 flex-wrap z-1">
                    <img
                        src="assets/images/bg/newsletter-bg.png"
                        alt=""
                        className="position-absolute inset-block-start-0 inset-inline-start-0 z-n1 w-100 h-100 opacity-6"
                    />
                    <div className="row ">
                        <div className="col-lg-6 px-0">
                            <div className=' text-white'>
                                <p className=" Popins-700 fs-64 lh-1 ">
                                    Don't Miss Out on Nutrition Deals
                                </p>
                                <p className="Popins-600 fs-30 my-22">
                                    SIGN UP FOR THE PROMOTION & OFFER!
                                </p>
                                <form onSubmit={handleSubmit} className="position-relative">
                                    <input
                                        type="email"
                                        className="form-control py-14 px-16 pe-144 newsletter-input"
                                        placeholder="Your email address..."
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    <button
                                        type="submit"
                                        className="btn btn-main-two position-absolute top-50 translate-middle-y inset-inline-end-0 me-10 "
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? 'Subscribing...' : 'Subscribe'}
                                    </button>
                                </form>
                            </div>
                        </div>
                        <div className="col-xl-6 text-center">
                            <img src={Nimg} alt="" className='w-50 news-img' />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsletterOne;
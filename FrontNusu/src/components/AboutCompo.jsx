import React from 'react'
import FaqImg from '../newassets/faq/FaqImg.jpg';
import { Link } from 'react-router-dom';
import './HeaderOne.css';
import './Faq.css';
const AboutCompo = () => {
    return (
        <div className='bg-white'>
            <div className="container-fluid w-fluid mt-32">
                <div className="row">
                    <div className="col-lg-6 d-flex flex-column bg-color-blue align-items-center rounded-start">
                        <p className='faqcart mb-0'>From Cart to Doorstep,</p>
                        <p className='faqcart '>Your Own Nutrition Store.</p>
                        <p className='faqpara p-5'>At NutritionLife.com, we make your wellness journey simple and convenient. With just a few clicks, your favorite health and nutrition products are on their way—straight to your doorstep.
                            No hassle, no delay—just fast, easy access to the supplements and vitamins you trust.</p>
                    </div>
                    <div className="col-lg-6 px-0 rounded-end">
                        <img
                            src={FaqImg}
                            alt="Nutrition Banner"
                            style={{ width: '100%', height: 'auto' }}
                            className='rounded-end'
                        />
                    </div>
                </div>
                <div className="row mt-32">
                    <div className="col-lg-6 faq-col-bg rounded-10 p-10">
                        <p className='faq-h'>Better Nutrition, Better Living </p>
                        <p className='faq-h'> - Why Choose NutritionLife?</p>
                        <p>NutritionSouq.com is your go-to destination for premium health, wellness,
                            and sports nutrition products across the Middle East.
                            We aim to simplify your journey to better health by offering a curated
                            selection of trusted global brands—all in one convenient platform.
                        </p>
                        <p>We bridge the gap between quality nutrition and easy accessibility by delivering top-tier supplements, vitamins, organic goods, and wellness products straight to your door. </p>
                        <p>Whether you’re a fitness enthusiast, a health-conscious individual, or just beginning your wellness journey, we provide everything you need to support your lifestyle and goals.</p>
                        <p>With a strong focus on customer satisfaction, product authenticity, and lightning-fast delivery, NutritionLife.com is more than just a store—it’s your reliable partner in health. </p>
                        <p>Experience the perfect blend of convenience, quality, and care with every order you place</p>
                    </div>
                    <div className="col-lg-6 ">
                        <div className='faq-col-bg rounded-10 p-10'>
                            <p className='faq-secondh faq-col-bg'>
                                <i class="bi bi-check-circle-fill color-blue me-5"></i>
                                Trusted Brands</p>
                            <p>We offer only the best, most reliable health and nutrition brands in the industry. Whether you're after daily vitamins, protein powders, or specialty supplements, NutritionLife.com brings you trusted products that meet international quality and safety standards</p>
                        </div>

                        <div className='faq-col-bg rounded-10 p-10 mt-13'>
                            <p className='faq-secondh mt-13'>
                                <i class="bi bi-check-circle-fill color-blue me-5"></i>
                                Customer Focused</p>
                            <p>Your satisfaction is our priority. From expert support to easy returns, our team is dedicated to giving you a smooth and personalized shopping experience. We're always here to help you find the right products for your goals.</p>
                        </div>

                        <div className='faq-col-bg rounded-10 p-10 mt-13'>
                            <p className='faq-secondh'>
                                <i class="bi bi-check-circle-fill color-blue me-5"></i>
                                Fast Delivery</p>
                            <p>We understand that your health can't wait. That’s why we provide quick and efficient delivery across the Middle East. From the moment you place your order to the second it arrives, we prioritize speed without compromising service quality.</p>
                        </div>

                    </div>
                </div>
                <div className="row">
                    <p className='faq-h'>Dive into NutritionLife’s Diverse Product Selection.</p>
                    <p>Discover a wide range of health and wellness essentials at NutritionLife.com. From sports nutrition and organic supplements to beauty care and healthy snacks, we’ve got something for every lifestyle. Our carefully selected products are
                        designed to support your fitness, health, and everyday well-being—all in one convenient place</p>
                  
                     <div className="col-lg-6 mt-10 w-about-col   faq-col-bg rounded-10 py-10">
                        <div className="row">
                            <div className="col-lg-7">
                                <p className='faq-secondh'>Sport Nutrition</p>
                                <p className='my-12'>Boost performance, build strength, and recover faster with premium supplement.</p>
                                <Link to="/sportsnutrition" className='rounded-pill  p-8 faq-shopbtn'>Shop Now</Link>
                            </div>
                        </div>

                    </div>
                    <div className="col-lg-6 mt-10 ms-lg-3 faq-col-bg rounded-10 py-10">
                        <div className="row">
                            <div className="col-lg-7">
                                <p className='faq-secondh'>Vitamins & Minerals</p>
                                <p className='my-12'>Essential nutrients to support immunity, energy, and overall daily health.</p>
                                <Link to="/vitamins&minerals" className='rounded-pill  p-8 faq-shopbtn'>Shop Now</Link>
                            </div>
                        </div>

                    </div>
                      <div className="col-lg-6 mt-10 w-about-col   faq-col-bg rounded-10 py-10">
                        <div className="row">
                            <div className="col-lg-7">
                                <p className='faq-secondh'>Organic</p>
                                <p className='my-12'>Clean, natural, chemical-free products for a healthier, balanced lifestyle.</p>
                                <Link to="/shop" className='rounded-pill  p-8 faq-shopbtn'>Shop Now</Link>
                            </div>
                        </div>

                    </div>
                   <div className="col-lg-6 mt-10 ms-lg-3 faq-col-bg rounded-10 py-10">
                        <div className="row">
                            <div className="col-lg-7">
                                <p className='faq-secondh'>Healthy Snacks</p>
                                <p className='my-12'>Nutritious bites to fuel your day—delicious and guilt-free choices.</p>
                                <Link to="/healthy-foods" className='rounded-pill  p-8 faq-shopbtn'>Shop Now</Link>
                            </div>
                        </div>

                    </div>
                     <div className="col-lg-6 mt-10 w-about-col   faq-col-bg rounded-10 py-10">
                        <div className="row">
                            <div className="col-lg-7">
                                <p className='faq-secondh'>Arabic Sweet</p>
                                <p className='my-12'>Traditional treats made healthier, with rich flavors and natural ingredients.</p>
                                <Link to="/arabicsweet" className='rounded-pill  p-8 faq-shopbtn'>Shop Now</Link>
                            </div>
                        </div>

                    </div>
                   <div className="col-lg-6  ms-lg-3 mt-10 faq-col-bg rounded-10 py-10">
                        <div className="row">
                            <div className="col-lg-7">
                                <p className='faq-secondh'>Body Care</p>
                                <p className='my-12'>Nourish and protect your skin with gentle, effective body solutions.</p>
                                <Link to="/bodycare" className='rounded-pill  p-8 faq-shopbtn'>Shop Now</Link>
                            </div>
                        </div>

                    </div>
                       <div className="col-lg-6 mt-10  w-about-col   faq-col-bg rounded-10 py-10">
                        <div className="row">
                            <div className="col-lg-7">
                                <p className='faq-secondh'>Beauty Care</p>
                                <p className='my-12'>Enhance your glow with products that promote natural, radiant beauty.</p>
                                <Link to="/beautycare" className='rounded-pill  p-8 faq-shopbtn'>Shop Now</Link>
                            </div>
                        </div>

                    </div>
                    <div className="col-lg-6 mt-10 ms-lg-3 faq-col-bg rounded-10 py-10">
                        <div className="row">
                            <div className="col-lg-7">
                                <p className='faq-secondh'>Activewear</p>
                                <p className='my-12'>Comfortable, stylish gear to support your movement and fitness goals.</p>
                                <Link to="/activewear" className='rounded-pill  p-8 faq-shopbtn'>Shop Now</Link>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutCompo;
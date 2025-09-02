import React from 'react'
import logo from '../Popins/logo.png';
import { Link } from 'react-router-dom'

const FooterOne = () => {

    return (
        <footer >
            <div className="container-fluid w-fluid">
                <div className=" d-lg-flex flex-wrap ">
                    <div className="footer-item ">
                        <div className="footer-item__logo bg-color-blue rounded text-center py-5">
                            <Link to="/">
                                {" "}
                                <img src={logo} alt="" />
                            </Link>
                            
                        </div>
                        <p className="text-center  Popins-400  footer-nusu-team ">
                            We're NutritionLife.com, an innovative <br /> team of nutrition & supplement suppliers.
                        </p>
                        <div className="footer-item ">
                            
                            <ul className="d-flex justify-content-center  gap-30 my-5">
                                <li>
                                    <Link
                                        to="/https://www.facebook.com"
                                        className="w-100 flex-center "
                                    >
                                        {/* <i className="ph-fill ph-facebook-logo  " /> */}
                                        <i class="bi bi-facebook social-icon-font color-blue"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/https://www.twitter.com"
                                        className="w-100 flex-center "
                                    >
                                        <i class="bi bi-instagram social-icon-font color-blue"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/https://www.linkedin.com"
                                        className="w-100 flex-center"
                                    >
                                        <i class="bi bi-tiktok social-icon-font color-blue"></i>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        to="/https://www.pinterest.com"
                                        className="w-44 flex-center"
                                    >
                                        <i class="bi bi-snapchat social-icon-font color-blue"></i>
                                    </Link>
                                </li>
                                <li >
                                    <Link
                                        to="/https://www.pinterest.com"
                                        className="   flex-center"
                                    >
                                        <i class="bi bi-linkedin social-icon-font color-blue"></i>
                                    </Link>
                                </li>
                            </ul>
                        </div>
                        <div className="flex-align text-center gap-16 mb-16 mt-16 souqmail-mbl-border">
                            <span className="w-40 h-40 flex-center rounded-circle bg-dark text-white text-md flex-shrink-0">
                                <i className="ph-fill ph-phone-call" />
                            </span>
                            <div className="flex-align gap-16 flex-wrap ">
                                <Link
                                    to="/tel:+00123456789"
                                    className="souqmail Popins-400 color-bl hover-text-main-600 "
                                >
                                    (+971)-505211570
                                </Link>

                            </div>
                        </div>
                        <div className="flex-align gap-16 mb-16 souqmail-mbl-border">
                            <span className="w-40 h-40 flex-center rounded-circle bg-dark text-white text-md flex-shrink-0">
                                <i className="ph-fill ph-envelope" />
                            </span>
                            <Link
                                to="/mailto:support24@marketpro.com"
                                className="souqmail Popins-400 color-bl hover-text-main-600 "
                            >
                                Shop@NutritionSouq.com
                            </Link>
                        </div>
                    </div>
                    <div>

                    </div>
                    <div className="footer-item ms-28 d-none d-lg-block ">
                        <h6 className="color-bl Popins-600 fs-24">My Account</h6>
                        <ul className="footer-menu">
                            <li className="mb-13">
                                <Link to="/profile" className="text-gray-600 Popins-400">
                                    Profile
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/wishlist" className="text-gray-600 Popins-400">
                                    Whishlist
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/shop" className="text-gray-600 Popins-400">
                                    Location
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/shop" className="text-gray-600 Popins-400">
                                    Nutrition Points
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/cart" className="text-gray-600 Popins-400">
                                    Shopping Cart
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-item ms-28 d-none d-lg-block ">
                        <h6 className=" color-bl Popins-600 fs-24">Promotions</h6>
                        <ul className="footer-menu">
                            <li className="mb-13">
                                <Link to="/catalog" className="text-gray-600 Popins-400">
                                    Catalog
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/shop" className="text-gray-600 Popins-400">
                                    Discount Offer
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/comboshop" className="text-gray-600 Popins-400">
                                    Combo Offer
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/dealweak" className="text-gray-600 Popins-400">
                                    Deal of the Week
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/nusup" className="text-gray-600 Popins-400">
                                    Nutrition & Supplement
                                </Link>
                            </li>
                            <li className="Popins-400 mb-13">
                                <Link to="/category" className="text-gray-600 Popins-400">
                                    Shop by Category
                                </Link>
                            </li>
                            <li className="Popins-400 ">
                                <Link to="/brand" className="text-gray-600 Popins-400">
                                    Shop by Brand
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-item ms-28 d-none d-lg-block ">
                        <h6 className="color-bl Popins-600 fs-24">Top Categories</h6>
                        <ul className="footer-menu">
                            <li className="mb-13">
                                <Link to="/sportsnutrition" className="text-gray-600 Popins-400">
                                    Sport Nutrition
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link
                                    to="/vitamins&minerals"
                                    className="text-gray-600 Popins-400"
                                >
                                    Vitamins & Minerals
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/shop" className="text-gray-600 Popins-400">
                                    Organic
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/healthyfoods" className="text-gray-600 Popins-400">
                                    Healthy Snacks
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/arabicsweet" className="text-gray-600 Popins-400">
                                    Arabic Sweet
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/bodycare" className="text-gray-600 Popins-400">
                                    Body care
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/beautycare" className="text-gray-600 Popins-400">
                                    Beauty Care
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/activewear" className="text-gray-600 Popins-400">
                                    Active Wear
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-item ms-28 d-none d-lg-block ">
                        <h6 className="color-bl Popins-600 fs-24">Order & Policies</h6>
                        <ul className="footer-menu">
                            <li className="mb-13">
                                <Link to="/faq" className="text-gray-600 Popins-400">
                                    FAQ
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/returnpolicy" className="text-gray-600 Popins-400">
                                    Return Policy
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/privacy" className="text-gray-600 Popins-400">
                                    Privacy Policy
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/terms" className="text-gray-600 Popins-400">
                                    Terms & Conditions
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/shipping" className="text-gray-600 Popins-400">
                                    Shipping & Delivery
                                </Link>
                            </li>
                            <li className="Popins-400">
                                <Link to="/originalproducts" className="text-gray-600 Popins-400">
                                    Original Products
                                </Link>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-item ms-28 d-none d-lg-block ">
                        <h6 className="color-bl Popins-600 fs-24">Discover Us</h6>
                        <ul className="footer-menu">
                            <li className="mb-13">
                                <Link to="/about" className="text-gray-600 Popins-400">
                                    About US
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/contact" className="text-gray-600 Popins-400">
                                    Contact Us
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/wellhub" className="text-gray-600 Popins-400">
                                    Wellness Hub
                                </Link>
                            </li>
                            <li className="mb-13">
                                <Link to="/wellhub" className="text-gray-600 Popins-400">
                                    Ask a Question
                                </Link>
                            </li>


                        </ul>
                    </div>

                </div>


                <div className="d-lg-none mt-44">
                    <div class="accordion footer-accordion" id="mobileMenuAccordion">

                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="footer-accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseAccount">
                                    My Account
                                    <span class="custom-toggle-icon">+</span>
                                </button>
                            </h2>
                            <div id="collapseAccount" class="accordion-collapse collapse show">
                                <div class="accordion-body">
                                    <ul className="footer-menu-mb">
                                        <li className="mb-16">
                                            <Link to="/profile" className="text-gray-600 hover-text-main-600">
                                                Profile
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shop" className="text-gray-600 hover-text-main-600">
                                                Whishlist
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shop" className="text-gray-600 hover-text-main-600">
                                                Location
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shop" className="text-gray-600 hover-text-main-600">
                                                Nutrition Points
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shop" className="text-gray-600 hover-text-main-600">
                                                Shopping Cart
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>


                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="footer-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapsePromotions">
                                    Promotions
                                    <span class="custom-toggle-icon">+</span>
                                </button>
                            </h2>
                            <div id="collapsePromotions" class="accordion-collapse collapse">
                                <div class="accordion-body">
                                    <ul className="footer-menu">
                                        <li className="mb-16">
                                            <Link to="/catalog" className="text-gray-600 hover-text-main-600">
                                                Catalog
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shop" className="text-gray-600 hover-text-main-600">
                                                Discount Offer
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shop" className="text-gray-600 hover-text-main-600">
                                                Combo Offer
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shop" className="text-gray-600 hover-text-main-600">
                                                Deal of the Week
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/nusup" className="text-gray-600 hover-text-main-600">
                                                Nutrition & Supplement
                                            </Link>
                                        </li>

                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="footer-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseCategories">
                                    Top Categories
                                    <span class="custom-toggle-icon">+</span>
                                </button>
                            </h2>
                            <div id="collapseCategories" class="accordion-collapse collapse">
                                <div class="accordion-body">
                                    <ul className="footer-menu">
                                        <li className="mb-16">
                                            <Link to="/sports-nutrition" className="text-gray-600 hover-text-main-600">
                                                Sport Nutrition
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link
                                                to="/vitamins-&-minerals"
                                                className="text-gray-600 hover-text-main-600"
                                            >
                                                Vitamins & Minerals
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shop" className="text-gray-600 hover-text-main-600">
                                                Organic
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/healthfood" className="text-gray-600 hover-text-main-600">
                                                Healthy Snacks
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/arabicsweet" className="text-gray-600 hover-text-main-600">
                                                Arabic Sweet
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/bodycare" className="text-gray-600 hover-text-main-600">
                                                Body care
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/beautycare" className="text-gray-600 hover-text-main-600">
                                                Beauty Care
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/activewear" className="text-gray-600 hover-text-main-600">
                                                Active Wear
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="footer-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOrders">
                                    Order & Policies
                                    <span class="custom-toggle-icon">+</span>
                                </button>
                            </h2>
                            <div id="collapseOrders" class="accordion-collapse collapse">
                                <div class="accordion-body">
                                    <ul className="footer-menu">
                                        <li className="mb-16">
                                            <Link to="/faq" className="text-gray-600 hover-text-main-600">
                                                FAQ
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/returnpolicy" className="text-gray-600 hover-text-main-600">
                                                Return Policy
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/privacy" className="text-gray-600 hover-text-main-600">
                                                Privacy Policy
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/terms" className="text-gray-600 hover-text-main-600">
                                                Terms & Conditions
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shipping" className="text-gray-600 hover-text-main-600">
                                                Shipping & Delivery
                                            </Link>
                                        </li>
                                        <li className="">
                                            <Link to="/originalproducts" className="text-gray-600 hover-text-main-600">
                                                Original Products
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                        <div class="accordion-item">
                            <h2 class="accordion-header">
                                <button class="footer-accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseDiscover">
                                    Discover Us
                                    <span class="custom-toggle-icon">+</span>
                                </button>
                            </h2>
                            <div id="collapseDiscover" class="accordion-collapse collapse">
                                <div class="accordion-body">
                                    <ul className="footer-menu">
                                        <li className="mb-16">
                                            <Link to="/faq" className="text-gray-600 hover-text-main-600">
                                                FAQ
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/returnpolicy" className="text-gray-600 hover-text-main-600">
                                                Return Policy
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/privacy" className="text-gray-600 hover-text-main-600">
                                                Privacy Policy
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/terms" className="text-gray-600 hover-text-main-600">
                                                Terms & Conditions
                                            </Link>
                                        </li>
                                        <li className="mb-16">
                                            <Link to="/shipping" className="text-gray-600 hover-text-main-600">
                                                Shipping & Delivery
                                            </Link>
                                        </li>
                                        <li className="">
                                            <Link to="/originalproducts" className="text-gray-600 hover-text-main-600">
                                                Original Products
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>


            </div>
        </footer>

    )
}

export default FooterOne










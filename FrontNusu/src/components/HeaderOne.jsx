import React, { useEffect, useState, useContext, useRef } from "react";
import query from "jquery";
import './HeaderOne.css'
import { Link } from "react-router-dom";
import { useCart } from '../context/CartContext';
import "bootstrap-icons/font/bootstrap-icons.css";
import { CurrencyContext } from '../context/CurrencyContext';
import logo from '../Popins/logo.png';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const HeaderOne = () => {
  const [user, setUser] = useState(null);
  const { currency, setCurrency } = useContext(CurrencyContext);
  const [language, setLanguage] = useState("English");
  const [scroll, setScroll] = useState(false);
  const navigate = useNavigate();
  const [searchInput, setSearchInput] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { cartCount, wishlistCount } = useCart();
  const selectRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState("");
  useEffect(() => {
    window.onscroll = () => {
      if (window.pageYOffset < 150) {
        setScroll(false);
      } else if (window.pageYOffset > 150) {
        setScroll(true);
      }
      return () => (window.onscroll = null);
    };
    const selectElement = query(".js-example-basic-single");
    selectElement.select2();

    return () => {
      if (selectElement.data("select2")) {
        selectElement.select2("destroy");
      }
    };
  }, []);


  useEffect(() => {

    const userData = localStorage.getItem('user');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        console.error('Error parsing user data', e);
      }
    }

  }, []);

  // Mobile menu support
  const [menuActive, setMenuActive] = useState(false);
  const [activeIndex, setActiveIndex] = useState(null);
  const handleMenuClick = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  const handleMenuToggle = () => {
    setMenuActive(!menuActive);
  };

  // Search control support
  const [activeSearch, setActiveSearch] = useState(false);
  const handleSearchToggle = () => {
    setActiveSearch(!activeSearch);
  };

  // category control support
  const [activeCategory, setActiveCategory] = useState(false);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (searchInput.length > 2) {
        try {
          const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/search?q=${searchInput}`);
          setSuggestions(response.data);
          setShowSuggestions(true);
        } catch (error) {
          console.error('Error fetching suggestions:', error);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    };

    const timerId = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(timerId);
  }, [searchInput]);

  const handleSuggestionClick = (id, type) => {
    navigate(`/uniprod/${id}?type=${type}`);
    setSearchInput('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  // Handle form submission
  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (selectedCategory) {
      // Map category names to their corresponding URLs
      const categoryUrls = {
        "Sports Nutrition": "/sportsnutrition",
        "Vitamin&Mineral": "/vitaminmineral",
        "Organic": "/organic",
        "Healthy Snacks": "/healthysnacks",
        "Arabic Sweet": "/arabicsweet",
        "Body Care": "/bodycare",
        "Beauty Care": "/beautycare",
        "Activewear": "/activewear"
      };

      // Navigate to the corresponding URL
      if (categoryUrls[selectedCategory]) {
        navigate(categoryUrls[selectedCategory]);
      }
    }
  };

  // Update the useEffect to initialize Select2 with change handler
  useEffect(() => {
    window.onscroll = () => {
      if (window.pageYOffset < 150) {
        setScroll(false);
      } else if (window.pageYOffset > 150) {
        setScroll(true);
      }
      return () => (window.onscroll = null);
    };

    const selectElement = query(".js-example-basic-single");
    selectElement.select2();

    // Add change event listener to update selected category
    selectElement.on("change", (e) => {
      setSelectedCategory(e.target.value);
    });

    return () => {
      if (selectElement.data("select2")) {
        selectElement.select2("destroy");
      }
    };
  }, []);

  return (
    <>
      <div className='overlay' />
      <div
        className={`side-overlay ${(menuActive || activeCategory) && "show"}`}
      />
      {/* ==================== Search Box Start Here ==================== */}
      <form action='#' className={`search-box ${activeSearch && "active"}`}>
        <button
          onClick={handleSearchToggle}
          type='button'
          className='search-box__close position-absolute inset-block-start-0 inset-inline-end-0 m-16 w-48 h-48 border border-gray-100 rounded-circle flex-center text-white hover-text-gray-800 hover-bg-white text-2xl transition-1'
        >
          <i className='ph ph-x' />
        </button>
        <div className='container-fluid'>
          <div className='position-relative'>
            <input
              type='text'
              className='form-control py-16 px-24 text-xl rounded-pill pe-64'
              placeholder="Search for a product or brand"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onFocus={() => searchInput.length > 2 && setShowSuggestions(true)}
            />

            {showSuggestions && suggestions.length > 0 && (
              <div className="suggestions-dropdown position-absolute top-100 start-0 end-0 bg-white border border-gray-200 rounded mt-1 shadow-lg z-10">
                {suggestions.map((item) => (
                  <div
                    key={item._id}
                    className="suggestion-item p-2 hover-bg-gray-100 cursor-pointer d-flex align-items-center"
                    onClick={() => handleSuggestionClick(item._id, item.type)}
                  >
                    {item.image && (
                      <div className="suggestion-image me-3">
                        <img
                          src={`${process.env.REACT_APP_API_BASE_URL}${item.image}`}
                          alt={item.productName}
                          className="img-fluid"
                          style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                        />
                      </div>
                    )}

                    <div className="suggestion-details">
                      <div className="fw-medium">{item.productName}</div>
                      <div className="text-muted small">{item.brandName}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button
              type='submit'
              className='w-48 h-48 bg-color-blue rounded-circle flex-center text-xl text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-8'
            >
              <i className='ph ph-magnifying-glass text-white' />
            </button>
          </div>
        </div>
      </form>
      {/* ==================== Search Box End Here ==================== */}
      {/* ==================== Mobile Menu Start Here ==================== */}
      <div
        className={`mobile-menu scroll-sm d-lg-none d-block ${menuActive && "active z-100"
          }`}
      >
        <div className='mobile-menu__inner '>
          <div className="bg-color-blue">
            <button
              onClick={() => {
                handleMenuToggle();
                setActiveIndex(null);
              }}
              type='button'
              className='close-button '
            >

              <i className='ph ph-x fs-1 fw-bold' />{" "}
            </button>

            <div className="d-flex py-8">
              <i class="ph ph-user-circle  text-white bg-color-blue fs-30 mx-8 "></i>
              <span className="text-white fs-24-500 ">
                {user ? `${user.firstName} ${user.lastName}` : 'Guest'}
              </span>
            </div>

            <div className="text-center ">
              <Link
                to='/signup'
                className='fs-18 popins-500 color-bl bg-yellow w-fluid mb-10 mt-5 text-center py-5 rounded'
              >
                Sign in or register
              </Link>
            </div>


          </div>
          <div className='mobile-menu__menu ps-12'>
            <ul className='nav-menu flex-align nav-menu--mobile'>
              <li
                onClick={() => handleMenuClick(0)}
                className={`on-hover-item nav-menu__item has-submenu ${activeIndex === 0 ? "d-block" : ""
                  }`}
              ></li>
              <li className='nav-menu__item'>
                <Link to='/megadisc' className='nav-menu__link fs-20 mbl-bl popins-500'>
                  Mega Discount <span className="rounded-1 ms-5  px-13 fs-14 hot-mbl text-white Popins-400">Hot!</span>
                </Link>
              </li>
              <li className='nav-menu__item'>
                <Link
                  to='/comboshop'
                  className='nav-menu__link  fs-20 mbl-bl popins-500'
                  onClick={() => setActiveIndex(null)}
                >
                  Combo Offer <span className="rounded-1 px-13 ms-5 saver-mbl text-white Popins-400">Saver Deal</span>
                </Link>
              </li>
              <li className='nav-menu__item'>
                <Link
                  to='/nusup'
                  className='nav-menu__link  fs-20 mbl-bl popins-500'
                  onClick={() => setActiveIndex(null)}
                >
                  Nutrition & Supplement
                </Link>
              </li>
              <li className='nav-menu__item'>
                <Link
                  to='/healthyfoods'
                  className='nav-menu__link  fs-20 mbl-bl popins-500'
                  onClick={() => setActiveIndex(null)}
                >
                  Healthy Food
                </Link>
              </li>
              <li className='nav-menu__item'>
                <Link
                  to='/category'
                  className='nav-menu__link  fs-20 mbl-bl popins-500'
                  onClick={() => setActiveIndex(null)}
                >
                  Shop by Category
                </Link>
              </li>
              <li className='nav-menu__item'>
                <Link
                  to='/brand'
                  className='nav-menu__link  fs-20 mbl-bl popins-500'
                  onClick={() => setActiveIndex(null)}
                >
                  Shop by Brand
                </Link>
              </li>
              <li className='nav-menu__item'>
                <Link
                  to='/wellhub'
                  className='nav-menu__link  fs-20 mbl-bl popins-500'
                  onClick={() => setActiveIndex(null)}
                >
                  Wellness Hub
                </Link>
              </li>
              <li className='nav-menu__item'>
                <Link
                  to='/wellhub'
                  className='nav-menu__link  fs-20 mbl-bl popins-500'
                  onClick={() => setActiveIndex(null)}
                >
                  Ask a Question
                </Link>
              </li>
              <li className='nav-menu__item'>
                <Link
                  to='/contact'
                  className='nav-menu__link  fs-20 mbl-bl popins-500'
                  onClick={() => setActiveIndex(null)}
                >
                  Contact Us
                </Link>
              </li>
              <li className='nav-menu__item'>
                <Link
                  to='/trackorder'
                  className='nav-menu__link  fs-20 mbl-bl popins-500'
                  onClick={() => setActiveIndex(null)}
                >
                  Track Order
                </Link>
              </li>
              <hr className="w-fluid" />
              <li>
                <select
                  className="w-fluid border-0 fs-20 currency-select form-select"
                  aria-label="Disabled select example"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="AED">AED</option>
                  <option value="USD">USD</option>
                </select>
              </li>



              <li>
                <select
                  className="w-fluid border-0 fs-20 currency-select form-select"
                  aria-label="Disabled select example"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="AED">English</option>
                  <option value="USD">Arabic</option>
                </select>
              </li>


              <hr className="w-fluid" />
              <li >
                <div className="footer-item ps-14">
                  <ul className="d-flex justify-content-center gap-10 my-5 ">
                    <li>
                      <Link
                        to="/https://www.facebook.com"
                        className="w-25 flex-center "
                      >
                        {/* <i className="ph-fill ph-facebook-logo  " /> */}
                        <i class="bi bi-facebook social-icon-font color-blue"></i>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/https://www.twitter.com"
                        className="w-25 flex-center "
                      >
                        <i class="bi bi-instagram social-icon-font color-blue"></i>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/https://www.linkedin.com"
                        className="w-25 flex-center"
                      >
                        <i class="bi bi-tiktok social-icon-font color-blue"></i>
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/https://www.pinterest.com"
                        className="w-25 flex-center"
                      >
                        <i class="bi bi-snapchat social-icon-font color-blue"></i>
                      </Link>
                    </li>
                    <li >
                      <Link
                        to="/https://www.pinterest.com"
                        className=" w-25  flex-center"
                      >
                        <i class="bi bi-linkedin social-icon-font color-blue"></i>
                      </Link>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ==================== Mobile Menu End Here ==================== */}
      {/* ======================= Middle Top Start ========================= */}

      {/* ======================= Middle Top End ========================= */}
      {/* ======================= Middle Header Start ========================= */}
      <header className='header-middle bg-color-blue  border-gray-100'>
        <div className='container-fluid w-fluid'>
          <nav className='header-inner flex-between'>
            <div className='logo'>
              <Link to='/' className='link d-none d-lg-block'>
                <img src={logo} alt="" />
              </Link>
            </div>
        
            <form
              action='#'
              className='flex-align flex-wrap form-location-wrapper bg-white rounded'
              onSubmit={handleFormSubmit} // Add onSubmit handler
            >
              <div className='search-category d-flex h-336 border-0  search-form d-sm-flex d-none fs-14'>
                <i className='ph ph-dots-nine pt-8  fs-24 ps-3 text-dark' />
                <select
                  ref={selectRef}
                  className='js-example-basic-single'
                  name='state'
                >
                  <option value="">All Category</option>
                  <option value="Sports Nutrition">Sports Nutrition</option>
                  <option value="Vitamin&Mineral">Vitamin&Mineral</option>
                  <option value="Organic">Organic</option>
                  <option value="Healthy Snacks">Healthy Snacks</option>
                  <option value="Arabic Sweet">Arabic Sweet</option>
                  <option value="Body Care">Body Care</option>
                  <option value="Beauty Care">Beauty Care</option>
                  <option value="Activewear">Activewear</option>
                </select>
                {/* ... rest of the search input remains the same */}
                <div className='search-form__wrapper position-relative border-start'>
                  <input
                    type='text'
                    className='search-form__input common-input pt-9 ps-16 pe-18 border-0  pe-44 rounded-start-0'
                    placeholder="Search for a product or brand"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    onFocus={() => searchInput.length > 2 && setShowSuggestions(true)}
                  />
                  {showSuggestions && suggestions.length > 0 && (
                    <div className="suggestions-dropdown position-absolute top-100 start-0 end-0 bg-white border border-gray-200 rounded mt-1 shadow-lg z-10">
                      {suggestions.map((item) => (
                        <div
                          key={item._id}
                          className="suggestion-item p-2 hover-bg-gray-100 cursor-pointer d-flex align-items-center"
                          onClick={() => handleSuggestionClick(item._id, item.type)}
                        >
                          {item.image && (
                            <div className="suggestion-image me-3">
                              <img
                                src={`${process.env.REACT_APP_API_BASE_URL}${item.image}`}
                                alt={item.productName}
                                className="img-fluid"
                                style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                              />
                            </div>
                          )}
                          <div className="suggestion-details">
                            <div className="fw-medium">{item.productName}</div>
                            <div className="text-muted small">{item.brandName}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                  <button
                    type='submit'
                    className='w-twenty h-40 bg-yellow pt-2 text-dark px-5 rounded-end position-absolute top-50 translate-middle-y inset-inline-end-0 '
                  >
                    <div >
                      <span className="Popins-md fs-14">Search</span>
                      <span className="ms-3"> <i className='ph ph-magnifying-glass fw-bold fs-15' /></span>
                    </div>
                  </button>
                </div>
              </div>
            </form>
            <div className='header-right flex-align d-lg-block d-none'>
              <div className='flex-align flex-wrap gap-8'>
                <button
                  type='button'
                  className='search-icon flex-align d-lg-none d-flex gap-4 '
                >
                  <span className='text-2xl text-gray-700 d-flex position-relative item-hover__text'>
                    <i className='ph ph-magnifying-glass ' />
                  </span>
                </button>
                <Link to='/trackorder' className='flex-align '>
                  <span className='text-white fs-14 Popins-smbd ls-1  mt-6 item-hover__text'>
                    Track Order
                  </span>
                </Link>

                <span className="mt-6">|</span>

                <span
                  className='  fs-14 text-white mt-6 item-hover__text ls-1 cursor-pointer Popins-smbd '
                  onClick={() => setLanguage(language === "English" ? "Arabic" : "English")}
                >
                  <span >{language}</span>  <i class="bi bi-chevron-down Popins-smbd fs-14"></i>
                </span>
                <span className="mt-6">|</span>

                <span
                  className='ls-1  fs-14 text-white mt-6 item-hover__text cursor-pointer Popins-smbd '
                  onClick={() => setCurrency(currency === "AED" ? "USD" : "AED")}
                >
                  <span>{currency}</span>  <i class="bi bi-chevron-down Popins-smbd fs-14"></i>
                </span>
                <span className="mt-6">|</span>
                <Link to='/login' className='flex-align gap-4 item-hover'>
                  <span className='text-white mt-6 '>
                    <i className='ph ph-user fs-18' />
                    <span className="ms-1 Popins-smbd fs-14 ls-1">Login</span>
                  </span>
                </Link>
                <span className="mt-6">|</span>
                <Link to='/cart' className='flex-align gap-4 item-hover'>
                  <span className='text-2xl text-white d-flex position-relative me-6 mt-6 '>
                    <i className='ph ph-shopping-cart-simple' />
                    <span className='w-16 h-16 flex-center rounded-circle bg-danger text-white text-xs position-absolute top-n6 end-n4'>
                      {cartCount}
                    </span>
                  </span>
                </Link>
                <Link to='/wishlist' className='flex-align gap-4 item-hover'>
                  <span className='text-2xl text-white d-flex position-relative  mt-6 '>
                    <i className='ph ph-heart' />
                    <span className='w-16 h-16 flex-center rounded-circle bg-danger text-white text-xs position-absolute top-n6 end-n4'>
                      {wishlistCount}
                    </span>
                  </span>
                </Link>

              </div>
            </div>
          </nav>
        </div>
      </header>
      {/* ======================= Middle Header End ========================= */}
      {/* ==================== Header Start Here ==================== */}
      <header
        className={`header bg-color-blue border-gray-100 ${scroll && "fixed-header"
          }`}
      >
        <div className='container-fluid w-fluid'>
          <nav className='header-inner d-flex justify-content-between '>
            <div className='flex-align menu-category-wrapper'>
              <div className='header-menu d-lg-block d-none'>
                <ul className='d-flex '>
                  <li className='on-hover-item nav-menu__item position-relative'>
                    <span className='badge-notification bg-danger text-white text-sm py-2 px-8 rounded-4 '>
                      Hot
                    </span>
                    <Link to='/megadisc' className='nav-menu__link pb-4 text-white Popins-md'>
                      Mega Discount
                    </Link>
                  </li>
                  <li className='on-hover-item nav-menu__item ms-18'>
                    <Link to='/comboshop' className='nav-menu__link pb-3 text-white Popins-md '>
                      Combo Offer
                    </Link>
                    <span className='badge-notification bg-green text-white text-sm py-2 px-8 rounded-4'>

                      Saver
                    </span>
                  </li>
                  <li className='on-hover-item nav-menu__item ms-18'>
                    <Link to='/nusup' className='nav-menu__link pb-3 text-white Popins-md'>
                      Nutrition & Supplement
                    </Link>
                  </li>
                  <li className='on-hover-item nav-menu__item ms-18'>
                    <Link to='/healthyfoods' className='nav-menu__link pb-3 text-white Popins-md'>
                      Healthy Food
                    </Link>
                  </li>
                  <li className='on-hover-item nav-menu__item ms-18 '>
                    <Link to='/wellhub' className='nav-menu__link pb-3 text-white Popins-md'>
                      Wellness Hub
                    </Link>
                  </li>
                  <li className='on-hover-item nav-menu__item ms-18'>
                    <Link to='/wellhub' className='nav-menu__link pb-3 text-white Popins-md'>
                      Ask a Question
                    </Link>
                  </li>
                  <li className='on-hover-item nav-menu__item ms-18 '>
                    <Link to='/contact' className='nav-menu__link pb-3 text-white Popins-md'>

                      Contact Us
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className='header-right flex-align ms-13 mt-9'>
              <Link
                to='/dealweak'
                className='bg-yellow text-dark py-8 px-8 rounded-top flex-align gap-4 d-lg-flex d-none Popins-md'
              >
                <div className='d-flex'>
                  <i class="ph ph-seal-percent fs-24 "></i>
                </div>

                Deal of the Weak!
              </Link>
              <div className='me-16 d-lg-none d-block'>
                <div className='flex-align flex-wrap gap-12'>
                  <Link to='/' className='mobile-menu__logo'>
                    <img src={logo} alt="" />
                  </Link>
                </div>
              </div>
            </div>
            <div className='header-right flex-align mt-9'>
              <Link
                to='https://wa.me/971566638811'
                target='_blank'
                rel='noopener noreferrer'
                className='bg-green text-white py-4 px-8 rounded-top flex-align gap-4  d-lg-flex d-none Popins-md'
              >
                <div className='d-flex '>
                  <i class="bi bi-whatsapp fs-22"></i>
                </div>
                Order on WhatsApp
              </Link>
              <div className='me-16 d-lg-none d-block'>
                <div className='flex-align flex-wrap gap-12'>
                  <button
                    onClick={handleSearchToggle}
                    type='button'
                    className='search-icon flex-align d-lg-none d-flex gap-4 item-hover'
                  >
                    <span className='text-2xl text-gray-700 d-flex position-relative item-hover__text'>
                      <i className='ph ph-magnifying-glass text-white' />
                    </span>
                  </button>
                </div>
              </div>
              <button
                onClick={handleMenuToggle}
                type='button'
                className='toggle-mobileMenu d-lg-none ms-3n text-gray-800 text-4xl d-flex'
              >
                <i className='bi bi-grid-3x3-gap text-white' />
              </button>

            </div>
          </nav>

        </div>
        <div className="d-flex mbl-wadw">
          <Link
            to='/dealweak'
            className='bg-yellow text-dark p-5  w-100 flex-align justify-content-center gap-5 d-lg-none Popins-500'
          >
            <div className='d-flex'>
              <i class="ph ph-seal-percent fs-3 "></i>
            </div>

            Deal of the Weak!
          </Link>
          <Link
            to='https://wa.me/971566638811'
            className='bg-green text-white p-5  w-100 flex-align gap-5 d-lg-none Popins-500 justify-content-center'
          >
            <div className='d-flex'>
              <i class="ph ph-whatsapp-logo fs-3 "></i>
            </div>

            Order on Whatsapp
          </Link>
        </div>

      </header>
    </>
  );
};

export default HeaderOne;
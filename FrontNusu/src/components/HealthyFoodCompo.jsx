import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import "./HeaderOne.css";

const HealthyFoodCompo = () => {
    let [grid, setGrid] = useState(false)

    let [active, setActive] = useState(false)
    let sidebarController = () => {
        setActive(!active)
    }
        return (
           <section className="shop py-80">
            <div className={`side-overlay ${active && "show"}`}></div>
            <div className="container">
                <div className="row">
                    {/* Sidebar Start */}
                    <div className="col-lg-3">
                        <div className={`shop-sidebar ${active && "active"}`}>
                            <button onClick={sidebarController}
                                type="button"
                                className="shop-sidebar__close d-lg-none d-flex w-32 h-32 flex-center border border-gray-100 rounded-circle hover-bg-main-600 position-absolute inset-inline-end-0 me-10 mt-8 hover-text-white hover-border-main-600"
                            >
                                <i className="ph ph-x" />
                            </button>
                            <div className="shop-sidebar__box border border-gray-100 rounded-8 ">
                                <h6 className=" bg-color-blue border-gray-100 text-white fs-18 ps-20 py-20 rounded-top popins-600 mb-0">
                                    Filters
                                </h6>
                                <div class="accordion filter-accordion" id="accordionExample">
                                    <div class="accordion-item rounded-0">
                                        <h2 class="accordion-header">
                                            <button class="accordion-button popins-500 fs-18" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                                Categories
                                            </button>
                                        </h2>
                                        <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <div class="form-check">
                                                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                    <label class="form-check-label filter-item-text-color fs-16 Popins-400" for="flexCheckDefault">
                                                        Default checkbox
                                                    </label>
                                                </div>

                                            </div>
                                        </div>
                                    </div>
                                    <div class="accordion-item">
                                        <h2 class="accordion-header">
                                            <button class="accordion-button collapsed  popins-500 fs-18" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                                Brands
                                            </button>
                                        </h2>
                                        <div id="collapseTwo" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <strong>This is the second item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It’s also worth noting that just about any HTML can go within the <code>.accordion-body</code>, though the transition does limit overflow.
                                            </div>
                                        </div>
                                    </div>
                                    <div class="accordion-item">
                                        <h2 class="accordion-header">
                                            <button class="accordion-button collapsed  popins-500 fs-18" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                Flavours
                                            </button>
                                        </h2>
                                        <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <div class="form-check">
                                                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                    <label class="form-check-label filter-item-text-color fs-16 Popins-400" for="flexCheckDefault">
                                                        Vanilla (08)
                                                    </label>
                                                </div>
                                                <div class="form-check">
                                                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                    <label class="form-check-label filter-item-text-color fs-16 Popins-400" for="flexCheckDefault">
                                                        Chocolate (100)
                                                    </label>
                                                </div>
                                                <div class="form-check">
                                                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                    <label class="form-check-label filter-item-text-color fs-16 Popins-400" for="flexCheckDefault">
                                                        Strawberry (55)
                                                    </label>
                                                </div>
                                                <div class="form-check">
                                                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                    <label class="form-check-label filter-item-text-color fs-16 Popins-400" for="flexCheckDefault">
                                                        Unflavored (81)
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="accordion-item">
                                        <h2 class="accordion-header">
                                            <button class="accordion-button collapsed  popins-500 fs-18" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                Goals
                                            </button>
                                        </h2>
                                        <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <strong>This is the third item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It’s also worth noting that just about any HTML can go within the <code>.accordion-body</code>, though the transition does limit overflow.
                                            </div>
                                        </div>
                                    </div>
                                    <div class="accordion-item">
                                        <h2 class="accordion-header">
                                            <button class="accordion-button collapsed  popins-500 fs-18" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                Gender
                                            </button>
                                        </h2>
                                        <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <div class="form-check">
                                                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                    <label class="form-check-label" for="flexCheckDefault">
                                                        Both Gender (800)
                                                    </label>
                                                </div>
                                                <div class="form-check">
                                                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                    <label class="form-check-label" for="flexCheckDefault">
                                                        Male (44)
                                                    </label>
                                                </div>
                                                <div class="form-check">
                                                    <input class="form-check-input" type="checkbox" value="" id="flexCheckDefault" />
                                                    <label class="form-check-label" for="flexCheckDefault">
                                                        Female (35)
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div class="accordion-item">
                                        <h2 class="accordion-header">
                                            <button class="accordion-button collapsed  popins-500 fs-18" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                Price
                                            </button>
                                        </h2>
                                        <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <strong>This is the third item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It’s also worth noting that just about any HTML can go within the <code>.accordion-body</code>, though the transition does limit overflow.
                                            </div>
                                        </div>
                                    </div>
                                    <div class="accordion-item">
                                        <h2 class="accordion-header">
                                            <button class="accordion-button collapsed  popins-500 fs-18" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                Availability
                                            </button>
                                        </h2>
                                        <div id="collapseThree" class="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div class="accordion-body">
                                                <strong>This is the third item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. These classes control the overall appearance, as well as the showing and hiding via CSS transitions. You can modify any of this with custom CSS or overriding our default variables. It’s also worth noting that just about any HTML can go within the <code>.accordion-body</code>, though the transition does limit overflow.
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Sidebar End */}
                    {/* Content Start */}
                    <div className="col-lg-9">

                        <div className={`list-grid-wrapper ${grid && "list-view"}`}>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="#"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>

                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>

                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100  aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>


                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>


                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>


                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>


                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>


                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>

                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>

                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>

                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>

                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>

                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>


                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>
                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>

                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>










                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-16 position-relative transition-2">
                                <Link
                                    to="/product-details-two"
                                    className="product-card__thumb flex-center rounded-8  position-relative"
                                >
                                    <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                        -50%{" "}
                                    </span>
                                    <img
                                        src="assets/images/thumbs/product-two-img1.png"
                                        alt=""
                                        className="w-auto max-w-unset"
                                    />
                                </Link>
                                <div className="product-card__content mt-12">

                                    <div className="flex-align mb-5 mt-16 gap-6">
                                        <span className="text-xs fw-medium text-gray-500">4.8</span>
                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                            <i className="ph-fill ph-star" />
                                        </span>
                                        <span className="text-xs fw-medium text-gray-500">(12k)</span>
                                    </div>
                                    <div className="flex-align gap-4">
                                        <span className="text-main-600 text-md d-flex">
                                            <i className="ph-fill ph-storefront color-blue" />
                                        </span>
                                        <span className="text-gray-500 text-xs">
                                            By NutritionSouq.com
                                        </span>
                                    </div>
                                    <div className="product-card__price mt-5">

                                        <span className="text-heading text-md fw-semibold me-8 ">
                                            AED 0000.00 {" "}
                                        </span>
                                        <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                            AED 0000.00
                                        </span>
                                    </div>
                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                        <Link
                                            to="/product-details-two"
                                            className="link text-line-2"
                                            tabIndex={0}
                                        >
                                            MuscleTech Nitro-Tech Whey Protein, Test HD Elite, & Plati...
                                        </Link>
                                    </h6>


                                    <div className='d-flex '>
                                        <div className='bg-color-blue rounded w-100 aed'>
                                            <i className="ph ph-star text-white fs-18" />
                                            <span className='text-white popins-500 fs-18 ms-3 '>AED 0000.00</span>
                                            <p className='text-white popins-500 fs-13 ps-22 '>Member Price</p>
                                        </div>

                                    </div>

                                    <div className='d-flex mt-13'>
                                        <Link
                                            to="/cart"
                                            className="product-card__cart  bg-yellow text-heading  hover-text-white py-5 px-24 w-75  rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-shopping-cart fs-4" /> Add To Cart
                                        </Link>

                                        <Link
                                            to="/cart"
                                            className="product-card__cart px-11 bg-yellow text-heading  hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                            tabIndex={0}
                                        >
                                            <i className="ph ph-heart fs-4" />
                                        </Link>
                                    </div>


                                </div>
                            </div>




                        </div>
                        {/* Pagination Start */}
                        <ul className="pagination flex-center flex-wrap gap-16">
                            <li className="page-item">
                                <Link
                                    className="page-link h-64 w-64 flex-center text-xxl rounded-8 fw-medium text-neutral-600 border border-gray-100"
                                    to="#"
                                >
                                    <i className="ph-bold ph-arrow-left" />
                                </Link>
                            </li>
                            <li className="page-item active">
                                <Link
                                    className="page-link h-64 w-64 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100"
                                    to="#"
                                >
                                    01
                                </Link>
                            </li>
                            <li className="page-item">
                                <Link
                                    className="page-link h-64 w-64 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100"
                                    to="#"
                                >
                                    02
                                </Link>
                            </li>
                            <li className="page-item">
                                <Link
                                    className="page-link h-64 w-64 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100"
                                    to="#"
                                >
                                    03
                                </Link>
                            </li>
                            <li className="page-item">
                                <Link
                                    className="page-link h-64 w-64 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100"
                                    to="#"
                                >
                                    04
                                </Link>
                            </li>


                            <li className="page-item">
                                <Link
                                    className="page-link h-64 w-64 flex-center text-xxl rounded-8 fw-medium text-neutral-600 border border-gray-100"
                                    to="#"
                                >
                                    <i className="ph-bold ph-arrow-right" />
                                </Link>
                            </li>
                        </ul>
                        {/* Pagination End */}
                    </div>
                    {/* Content End */}
                </div>
            </div>
        </section>
        )
    }

    export default HealthyFoodCompo;
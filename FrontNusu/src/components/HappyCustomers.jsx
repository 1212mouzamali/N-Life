// import React from 'react';
// import { Link } from 'react-router-dom';
// import Slider from 'react-slick';

// const HappyCustomers = () => {
//     function SampleNextArrow(props) {
//         const { className, onClick } = props;
//         return (
//             <button
//                 type="button" onClick={onClick}
//                 className={` ${className} slick-next slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
//             >
//                 <i className="ph ph-caret-right" />
//             </button>
//         );
//     }
//     function SamplePrevArrow(props) {
//         const { className, onClick } = props;

//         return (

//             <button
//                 type="button"
//                 onClick={onClick}
//                 className={`${className} slick-prev slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
//             >
//                 <i className="ph ph-caret-left" />
//             </button>
//         );
//     }
//     const settings = {
//         dots: false,
//         arrows: true,
//         infinite: true,
//         speed: 1000,
//         slidesToShow: 5,
//         slidesToScroll: 1,
//         initialSlide: 0,
//         autoplay: true,
//         nextArrow: <SampleNextArrow />,
//         prevArrow: <SamplePrevArrow />,
//         responsive: [
//             {
//                 breakpoint: 1599,
//                 settings: {
//                     slidesToShow: 5,
//                 },
//             },
//             {
//                 breakpoint: 1399,
//                 settings: {
//                     slidesToShow: 4,
//                 },
//             },
//             {
//                 breakpoint: 992,
//                 settings: {
//                     slidesToShow: 3,
//                 },
//             },
//             {
//                 breakpoint: 575,
//                 settings: {
//                     slidesToShow: 2,
//                 },
//             },
//             {
//                 breakpoint: 424,
//                 settings: {
//                     slidesToShow: 1,
//                 },
//             },
//         ],
//     };
//     return (
//         <section className="organic-food pt-20">
//             <div className="container-fluid w-fluid">
//                 <div className="section-heading">
//                     <div className="flex-between flex-wrap gap-8">
//                         <p className='color-bl fs-36 Popins-600 happy-cutomer-h'>Our Happy Customers</p>
//                     </div>
//                 </div>
//                 <div className="organic-food__slider arrow-style-two">
//                     <Slider {...settings}>
//                         <div>
//                             <div className="product-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg">
//                                 <Link
//                                     to="/product-details"
//                                     className="product-card__thumb flex-center "
//                                 >

//                                     <div className=' py-1 rounded-10 px-8 customer-watch-live'>
//                                         <i class="bi bi-camera-video-fill"></i>
//                                         <span className='ms-1 popins-500 fs-14'>Watch Live</span></div>
//                                 </Link>
//                                 <div className="product-card__content mt-8">

//                                     <div className="flex-align gap-4">
//                                         <span className=" text-sm bg-white rounded-pill  p-6 d-flex ">

//                                             <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
//                                         </span>
//                                         <span className="popins-500 fs-14 text-white">
//                                             Haha Crop
//                                         </span>
//                                         <button className='border rounded-8 fs-12  px-8 opacity-50 ms-5 text-white '>Follow</button>
//                                     </div>
//                                     <p className="Popins-400 text-gray fs-13 mt-5">
//                                         Seamless blend of cutting-edge.. Ergonomic design for..
//                                         <Link to="/product-details" className="text-white popins-500 fs-13">
//                                             Read More
//                                         </Link>
//                                     </p>

//                                 </div>
//                             </div>
//                         </div>



//                         <div>
//                             <div className="product-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg overflow-hidden">

//                                 {/* Background video */}
//                                 <video
//                                     className="absolute top-0 left-0 w-full h-full object-cover -z-10"
//                                     src="assets/videos/demo1.mp4"
//                                     autoPlay
//                                     loop
//                                     muted
//                                     playsInline
//                                 ></video>

//                                 {/* Content Overlay */}
//                                 <a
//                                     href="https://www.youtube.com/watch?v=abcd1234"
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="product-card__thumb flex-center z-10 relative"
//                                 >
//                                     <div className="py-1 rounded-10 px-8 customer-watch-live bg-black/50">
//                                         <i className="bi bi-camera-video-fill text-white"></i>
//                                         <span className="ms-1 popins-500 fs-14 text-white">Watch Live</span>
//                                     </div>
//                                 </a>

//                                 <div className="product-card__content mt-8 relative z-10">
//                                     <div className="flex-align gap-4">
//                                         <span className="text-sm bg-white rounded-pill p-6 d-flex">
//                                             <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
//                                         </span>
//                                         <span className="popins-500 fs-14 text-white">Haha Crop</span>
//                                         <button className="border rounded-8 fs-12 px-8 opacity-50 ms-5 text-white">Follow</button>
//                                     </div>
//                                     <p className="Popins-400 text-gray fs-13 mt-5">
//                                         Seamless blend of cutting-edge.. Ergonomic design for..
//                                         <a
//                                             href="https://www.youtube.com/watch?v=abcd1234"
//                                             target="_blank"
//                                             rel="noopener noreferrer"
//                                             className="text-white popins-500 fs-13"
//                                         >
//                                             Read More
//                                         </a>
//                                     </p>
//                                 </div>
//                             </div>
//                         </div>


//                         <div>
//                             <div className="product-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg">
//                                 <Link
//                                     to="/product-details"
//                                     className="product-card__thumb flex-center "
//                                 >

//                                     <div className=' py-1 rounded-10 px-8 customer-watch-live'>
//                                         <i class="bi bi-camera-video-fill"></i>
//                                         <span className='ms-1 popins-500 fs-14'>Watch Live</span></div>
//                                 </Link>
//                                 <div className="product-card__content mt-8">

//                                     <div className="flex-align gap-4">
//                                         <span className=" text-sm bg-white rounded-pill  p-6 d-flex ">

//                                             <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
//                                         </span>
//                                         <span className="popins-500 fs-14 text-white">
//                                             Haha Crop
//                                         </span>
//                                         <button className='border rounded-8 fs-12  px-8 opacity-50 ms-5 text-white '>Follow</button>
//                                     </div>
//                                     <p className="Popins-400 text-gray fs-13 mt-5">
//                                         Seamless blend of cutting-edge.. Ergonomic design for..
//                                         <Link to="/product-details" className="text-white popins-500 fs-13">
//                                             Read More
//                                         </Link>
//                                     </p>

//                                 </div>
//                             </div>
//                         </div>

//                         <div>
//                             <div className="product-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg">
//                                 <Link
//                                     to="/product-details"
//                                     className="product-card__thumb flex-center "
//                                 >

//                                     <div className=' py-1 rounded-10 px-8 customer-watch-live'>
//                                         <i class="bi bi-camera-video-fill"></i>
//                                         <span className='ms-1 popins-500 fs-14'>Watch Live</span></div>
//                                 </Link>
//                                 <div className="product-card__content mt-8">

//                                     <div className="flex-align gap-4">
//                                         <span className=" text-sm bg-white rounded-pill  p-6 d-flex ">

//                                             <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
//                                         </span>
//                                         <span className="popins-500 fs-14 text-white">
//                                             Haha Crop
//                                         </span>
//                                         <button className='border rounded-8 fs-12  px-8 opacity-50 ms-5 text-white '>Follow</button>
//                                     </div>
//                                     <p className="Popins-400 text-gray fs-13 mt-5">
//                                         Seamless blend of cutting-edge.. Ergonomic design for..
//                                         <Link to="/product-details" className="text-white popins-500 fs-13">
//                                             Read More
//                                         </Link>
//                                     </p>

//                                 </div>
//                             </div>
//                         </div>

//                         <div>
//                             <div className="product-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg">
//                                 <Link
//                                     to="/product-details"
//                                     className="product-card__thumb flex-center "
//                                 >

//                                     <div className=' py-1 rounded-10 px-8 customer-watch-live'>
//                                         <i class="bi bi-camera-video-fill"></i>
//                                         <span className='ms-1 popins-500 fs-14'>Watch Live</span></div>
//                                 </Link>
//                                 <div className="product-card__content mt-8">

//                                     <div className="flex-align gap-4">
//                                         <span className=" text-sm bg-white rounded-pill  p-6 d-flex ">

//                                             <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
//                                         </span>
//                                         <span className="popins-500 fs-14 text-white">
//                                             Haha Crop
//                                         </span>
//                                         <button className='border rounded-8 fs-12  px-8 opacity-50 ms-5 text-white '>Follow</button>
//                                     </div>
//                                     <p className="Popins-400 text-gray fs-13 mt-5">
//                                         Seamless blend of cutting-edge.. Ergonomic design for..
//                                         <Link to="/product-details" className="text-white popins-500 fs-13">
//                                             Read More
//                                         </Link>
//                                     </p>

//                                 </div>
//                             </div>
//                         </div>



//                         <div>
//                             <div className="product-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg">
//                                 <Link
//                                     to="/product-details"
//                                     className="product-card__thumb flex-center "
//                                 >

//                                     <div className=' py-1 rounded-10 px-8 customer-watch-live'>
//                                         <i class="bi bi-camera-video-fill"></i>
//                                         <span className='ms-1 popins-500 fs-14'>Watch Live</span></div>
//                                 </Link>
//                                 <div className="product-card__content mt-8">

//                                     <div className="flex-align gap-4">
//                                         <span className=" text-sm bg-white rounded-pill  p-6 d-flex ">

//                                             <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
//                                         </span>
//                                         <span className="popins-500 fs-14 text-white">
//                                             Haha Crop
//                                         </span>
//                                         <button className='border rounded-8 fs-12  px-8 opacity-50 ms-5 text-white '>Follow</button>
//                                     </div>
//                                     <p className="Popins-400 text-gray fs-13 mt-5">
//                                         Seamless blend of cutting-edge.. Ergonomic design for..
//                                         <Link to="/product-details" className="text-white popins-500 fs-13">
//                                             Read More
//                                         </Link>
//                                     </p>

//                                 </div>
//                             </div>
//                         </div>
//                     </Slider>
//                 </div>
//             </div>
//         </section>

//     )
// }

// export default HappyCustomers;


import React from 'react';
import { Link } from 'react-router-dom';
import Slider from 'react-slick';

const HappyCustomers = () => {
    function SampleNextArrow(props) {
        const { className, onClick } = props;
        return (
            <button
                type="button" onClick={onClick}
                className={` ${className} slick-next slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
            >
                <i className="ph ph-caret-right" />
            </button>
        );
    }
    function SamplePrevArrow(props) {
        const { className, onClick } = props;

        return (

            <button
                type="button"
                onClick={onClick}
                className={`${className} slick-prev slick-arrow flex-center rounded-circle border border-gray-100 hover-border-main-600 text-xl hover-bg-main-600 hover-text-white transition-1`}
            >
                <i className="ph ph-caret-left" />
            </button>
        );
    }
    const settings = {
        dots: false,
        arrows: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 5,
        slidesToScroll: 1,
        initialSlide: 0,
        autoplay: true,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
        responsive: [
            {
                breakpoint: 1599,
                settings: {
                    slidesToShow: 5,
                },
            },
            {
                breakpoint: 1399,
                settings: {
                    slidesToShow: 4,
                },
            },
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 575,
                settings: {
                    slidesToShow: 2,
                },
            },
            {
                breakpoint: 424,
                settings: {
                    slidesToShow: 1,
                },
            },
        ],
    };
    return (
        <section className="organic-food pt-20">
            <div className="container-fluid w-fluid">
                <div className="section-heading">
                    <div className="flex-between flex-wrap gap-8">
                        <p className='color-bl fs-36 Popins-600 happy-cutomer-h'>Our Happy Customers</p>
                    </div>
                </div>
                <div className="organic-food__slider arrow-style-two">
                    <Slider {...settings}>
                         <div>
                            <div className="product-card demo-video-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg overflow-hidden">

                                {/* Background video */}
                                <video
                                    className="rounded-8 demo-video "
                                    src="assets/videos/demo1.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    
                                >
                                </video>

                                {/* Content Overlay */}
                                <a
                                    href="https://www.youtube.com/watch?v=abcd1234"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="product-card__thumb flex-center z-10 position-absolute"
                                >
                                    <div className="py-1 rounded-10 px-8 customer-watch-live bg-black/50">
                                        <i className="bi bi-camera-video-fill text-white"></i>
                                        <span className="ms-1 popins-500 fs-14 text-white">Watch Live</span>
                                    </div>
                                </a>

                                <div className="product-card__content mt-8 position-absolute customer-content">
                                    <div className="flex-align gap-4">
                                        <span className="text-sm bg-white rounded-pill p-6 d-flex">
                                            <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
                                        </span>
                                        <span className="popins-500 fs-14 text-white">Haha Crop</span>
                                        <button className="border rounded-8 fs-12 px-8 opacity-50 ms-5 text-white">Follow</button>
                                    </div>
                                    <p className="Popins-400 text-gray fs-13 mt-5">
                                        Seamless blend of cutting-edge.. Ergonomic design for..
                                        <a
                                            href="https://www.youtube.com/watch?v=abcd1234"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white popins-500 fs-13"
                                        >
                                            Read More
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>



                        <div>
                            <div className="product-card demo-video-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg overflow-hidden">

                                {/* Background video */}
                                <video
                                    className="rounded-8 demo-video "
                                    src="assets/videos/demo2.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    
                                >
                                </video>

                                {/* Content Overlay */}
                                <a
                                    href="https://www.youtube.com/watch?v=abcd1234"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="product-card__thumb flex-center z-10 position-absolute"
                                >
                                    <div className="py-1 rounded-10 px-8 customer-watch-live bg-black/50">
                                        <i className="bi bi-camera-video-fill text-white"></i>
                                        <span className="ms-1 popins-500 fs-14 text-white">Watch Live</span>
                                    </div>
                                </a>

                                <div className="product-card__content mt-8 position-absolute customer-content">
                                    <div className="flex-align gap-4">
                                        <span className="text-sm bg-white rounded-pill p-6 d-flex">
                                            <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
                                        </span>
                                        <span className="popins-500 fs-14 text-white">Haha Crop</span>
                                        <button className="border rounded-8 fs-12 px-8 opacity-50 ms-5 text-white">Follow</button>
                                    </div>
                                    <p className="Popins-400 text-gray fs-13 mt-5">
                                        Seamless blend of cutting-edge.. Ergonomic design for..
                                        <a
                                            href="https://www.youtube.com/watch?v=abcd1234"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white popins-500 fs-13"
                                        >
                                            Read More
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>


                         <div>
                            <div className="product-card demo-video-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg overflow-hidden">

                                {/* Background video */}
                                <video
                                    className="rounded-8 demo-video "
                                    src="assets/videos/demo3.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    
                                >
                                </video>

                                {/* Content Overlay */}
                                <a
                                    href="https://www.youtube.com/watch?v=abcd1234"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="product-card__thumb flex-center z-10 position-absolute"
                                >
                                    <div className="py-1 rounded-10 px-8 customer-watch-live bg-black/50">
                                        <i className="bi bi-camera-video-fill text-white"></i>
                                        <span className="ms-1 popins-500 fs-14 text-white">Watch Live</span>
                                    </div>
                                </a>

                                <div className="product-card__content mt-8 position-absolute customer-content">
                                    <div className="flex-align gap-4">
                                        <span className="text-sm bg-white rounded-pill p-6 d-flex">
                                            <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
                                        </span>
                                        <span className="popins-500 fs-14 text-white">Haha Crop</span>
                                        <button className="border rounded-8 fs-12 px-8 opacity-50 ms-5 text-white">Follow</button>
                                    </div>
                                    <p className="Popins-400 text-gray fs-13 mt-5">
                                        Seamless blend of cutting-edge.. Ergonomic design for..
                                        <a
                                            href="https://www.youtube.com/watch?v=abcd1234"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white popins-500 fs-13"
                                        >
                                            Read More
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>

                         <div>
                            <div className="product-card demo-video-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg overflow-hidden">

                                {/* Background video */}
                                <video
                                    className="rounded-8 demo-video "
                                    src="assets/videos/demo4.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    
                                >
                                </video>

                                {/* Content Overlay */}
                                <a
                                    href="https://www.youtube.com/watch?v=abcd1234"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="product-card__thumb flex-center z-10 position-absolute"
                                >
                                    <div className="py-1 rounded-10 px-8 customer-watch-live bg-black/50">
                                        <i className="bi bi-camera-video-fill text-white"></i>
                                        <span className="ms-1 popins-500 fs-14 text-white">Watch Live</span>
                                    </div>
                                </a>

                                <div className="product-card__content mt-8 position-absolute customer-content">
                                    <div className="flex-align gap-4">
                                        <span className="text-sm bg-white rounded-pill p-6 d-flex">
                                            <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
                                        </span>
                                        <span className="popins-500 fs-14 text-white">Haha Crop</span>
                                        <button className="border rounded-8 fs-12 px-8 opacity-50 ms-5 text-white">Follow</button>
                                    </div>
                                    <p className="Popins-400 text-gray fs-13 mt-5">
                                        Seamless blend of cutting-edge.. Ergonomic design for..
                                        <a
                                            href="https://www.youtube.com/watch?v=abcd1234"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white popins-500 fs-13"
                                        >
                                            Read More
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>

                          <div>
                            <div className="product-card demo-video-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg overflow-hidden">

                                {/* Background video */}
                                <video
                                    className="rounded-8 demo-video "
                                    src="assets/videos/demo5.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    
                                >
                                </video>

                                {/* Content Overlay */}
                                <a
                                    href="https://www.youtube.com/watch?v=abcd1234"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="product-card__thumb flex-center z-10 position-absolute"
                                >
                                    <div className="py-1 rounded-10 px-8 customer-watch-live bg-black/50">
                                        <i className="bi bi-camera-video-fill text-white"></i>
                                        <span className="ms-1 popins-500 fs-14 text-white">Watch Live</span>
                                    </div>
                                </a>

                                <div className="product-card__content mt-8 position-absolute customer-content">
                                    <div className="flex-align gap-4">
                                        <span className="text-sm bg-white rounded-pill p-6 d-flex">
                                            <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
                                        </span>
                                        <span className="popins-500 fs-14 text-white">Haha Crop</span>
                                        <button className="border rounded-8 fs-12 px-8 opacity-50 ms-5 text-white">Follow</button>
                                    </div>
                                    <p className="Popins-400 text-gray fs-13 mt-5">
                                        Seamless blend of cutting-edge.. Ergonomic design for..
                                        <a
                                            href="https://www.youtube.com/watch?v=abcd1234"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white popins-500 fs-13"
                                        >
                                            Read More
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>


                          <div>
                            <div className="product-card demo-video-card px-8 py-16 border border-gray-100 hover-border-main-600 rounded-16 position-relative bg-customer happy-cutomer-bg overflow-hidden">

                                {/* Background video */}
                                <video
                                    className="rounded-8 demo-video "
                                    src="assets/videos/demo6.mp4"
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    
                                >
                                </video>

                                {/* Content Overlay */}
                                <a
                                    href="https://www.youtube.com/watch?v=abcd1234"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="product-card__thumb flex-center z-10 position-absolute"
                                >
                                    <div className="py-1 rounded-10 px-8 customer-watch-live bg-black/50">
                                        <i className="bi bi-camera-video-fill text-white"></i>
                                        <span className="ms-1 popins-500 fs-14 text-white">Watch Live</span>
                                    </div>
                                </a>

                                <div className="product-card__content mt-8 position-absolute customer-content">
                                    <div className="flex-align gap-4">
                                        <span className="text-sm bg-white rounded-pill p-6 d-flex">
                                            <img src="assets/images/thumbs/watch-live-logo.png" alt="" />
                                        </span>
                                        <span className="popins-500 fs-14 text-white">Haha Crop</span>
                                        <button className="border rounded-8 fs-12 px-8 opacity-50 ms-5 text-white">Follow</button>
                                    </div>
                                    <p className="Popins-400 text-gray fs-13 mt-5">
                                        Seamless blend of cutting-edge.. Ergonomic design for..
                                        <a
                                            href="https://www.youtube.com/watch?v=abcd1234"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-white popins-500 fs-13"
                                        >
                                            Read More
                                        </a>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </Slider>
                </div>
            </div>
        </section>

    )
}

export default HappyCustomers;




import React, { useState, useEffect, useMemo, useContext } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Faq.css';
import "./HeaderOne.css";
import { CurrencyContext } from '../context/CurrencyContext';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast } from '../components/Toastify';

// Utility function to normalize strings for comparison
const normalizeString = (str) => {
  if (!str) return '';
  return str.toLowerCase().replace(/\s+/g, '');
};

const MegaDiscCompo = () => {
    const [megaImages, setMegaImages] = useState([]);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedFlavors, setSelectedFlavors] = useState([]);
    const [selectedGoals, setSelectedGoals] = useState([]);
    const [selectedGenders, setSelectedGenders] = useState([]);
    const [selectedPriceRanges, setSelectedPriceRanges] = useState([]);
    const [selectedAvailabilities, setSelectedAvailabilities] = useState([]);
    const [active, setActive] = useState(false);
    const [grid] = useState(false);
    const [exchangeRate, setExchangeRate] = useState(0.2723); // Default exchange rate

    const { currency } = useContext(CurrencyContext);
    const { addToCart, addToWishlist } = useCart();
    const navigate = useNavigate();

    const title = 'Mega Discount';
    const itemsPerPage = 12;

    const priceRanges = useMemo(() => [
        { label: "0-500", min: 0, max: 500 },
        { label: "500-1000", min: 500, max: 1000 },
        { label: "1000-2000", min: 1000, max: 2000 },
        { label: "2000-3000", min: 2000, max: 3000 }
    ], []);

    // Fetch exchange rate from backend
    useEffect(() => {
        const fetchExchangeRate = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/exchange-rate`);
                if (response.data.rate) {
                    setExchangeRate(response.data.rate);
                }
            } catch (error) {
                console.error('Using fallback exchange rate', error);
            }
        };

        fetchExchangeRate();
        const interval = setInterval(fetchExchangeRate, 3600000); // Refresh hourly
        return () => clearInterval(interval);
    }, []);

    // Format price based on selected currency
    const formatPrice = (price, currency) => {
        if (price === undefined || price === null) return currency === 'USD' ? '$0.00' : '0.00 AED';
        const value = currency === 'USD' ? price * exchangeRate : price;
        return currency === 'USD'
            ? `$${value.toFixed(2)}`
            : `${value.toFixed(2)} AED`;
    };

    const handleAddToCart = (e, product, variant) => {
        e.preventDefault();
        if (variant && variant.images && variant.images.length > 0) {
            addToCart({
                ...product,
                image: `${process.env.REACT_APP_API_BASE_URL}${variant.images[0]}`
            }, variant);
            navigate('/cart');
        } else {
            console.error("Variant or image missing for product:", product);
        }
    };

    const handleAddToWishlist = (e, product, variant) => {
        e.preventDefault();
        const wishlistItem = {
            ...product,
            id: product._id,
            price: variant.discountPrice > 0 ? variant.discountPrice : variant.originalPrice,
            originalPrice: variant.originalPrice,
            image: `${process.env.REACT_APP_API_BASE_URL}${variant.images[0]}`,
            productName: product.productName
        };

        addToWishlist(wishlistItem);
        blueToast('Product added to wishlist!');
    };

    useEffect(() => {
        const fetchMegaImages = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/mega`);
                const sortedImages = response.data.images.sort((a, b) => a.position - b.position);
                setMegaImages(sortedImages);
            } catch (err) {
                console.error('Error fetching mega images:', err);
            }
        };

        fetchMegaImages();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/single-products`);
                setProducts(response.data);
                setLoading(false);
            } catch (err) {
                setError(err.message);
                setLoading(false);
                console.error('Error fetching products:', err);
            }
        };

        fetchProducts();
    }, []);

    // Compute filter counts
    const filterCounts = useMemo(() => {
        const counts = {
            brands: {},
            flavors: {},
            goals: {},
            genders: {},
            priceRanges: {},
            availabilities: { 'In Stock': 0, 'Out of Stock': 0 }
        };

        const normalizedTitle = normalizeString(title);

        products.forEach(product => {
            const normalizedCategory = normalizeString(product.category);
            const normalizedProductTitle = normalizeString(product.titleName);
            
            const matchesTitle = normalizedCategory === normalizedTitle || 
                                normalizedProductTitle === normalizedTitle;
            
            if (!matchesTitle) return;

            // Brand count
            const brand = product.brandName || 'Unbranded';
            counts.brands[brand] = (counts.brands[brand] || 0) + 1;

            // Flavor count (from variants)
            if (product.variants && product.variants.length > 0) {
                product.variants.forEach(variant => {
                    if (variant.flavor) {
                        counts.flavors[variant.flavor] = (counts.flavors[variant.flavor] || 0) + 1;
                    }
                });
            }

            // Goals count
            if (product.goals) {
                counts.goals[product.goals] = (counts.goals[product.goals] || 0) + 1;
            }

            // Gender count
            if (product.gender) {
                counts.genders[product.gender] = (counts.genders[product.gender] || 0) + 1;
            }

            // Price range count
            const variant = product.variants?.[0];
            if (variant) {
                const price = variant.discountPrice || variant.originalPrice;
                priceRanges.forEach(range => {
                    if (price >= range.min && price < range.max) {
                        counts.priceRanges[range.label] = (counts.priceRanges[range.label] || 0) + 1;
                    }
                });
            }

            // Availability count
            if (variant) {
                const key = variant.quantity > 0 ? 'In Stock' : 'Out of Stock';
                counts.availabilities[key] = (counts.availabilities[key] || 0) + 1;
            }
        });

        return counts;
    }, [products, title, priceRanges]);

    // Filter products by all criteria
    const filteredProducts = useMemo(() => {
        const normalizedTitle = normalizeString(title);

        return products.filter(product => {
            const normalizedCategory = normalizeString(product.category);
            const normalizedProductTitle = normalizeString(product.titleName);
            
            const matchesTitle = normalizedCategory === normalizedTitle || 
                                normalizedProductTitle === normalizedTitle;
            
            if (!matchesTitle) return false;

            const variant = product.variants?.[0];

            // Brand filter
            if (selectedBrands.length > 0 &&
                (!product.brandName || !selectedBrands.includes(product.brandName))) {
                return false;
            }

            // Flavor filter
            if (selectedFlavors.length > 0) {
                const hasMatchingFlavor = product.variants?.some(variant =>
                    variant.flavor && selectedFlavors.includes(variant.flavor)
                );
                if (!hasMatchingFlavor) return false;
            }

            // Goals filter
            if (selectedGoals.length > 0 &&
                (!product.goals || !selectedGoals.includes(product.goals))) {
                return false;
            }

            // Gender filter
            if (selectedGenders.length > 0 &&
                (!product.gender || !selectedGenders.includes(product.gender))) {
                return false;
            }

            // Price filter
            if (selectedPriceRanges.length > 0 && variant) {
                const price = variant.discountPrice || variant.originalPrice;
                const inRange = selectedPriceRanges.some(rangeLabel => {
                    const range = priceRanges.find(r => r.label === rangeLabel);
                    return price >= range.min && price < range.max;
                });
                if (!inRange) return false;
            }

            // Availability filter
            if (selectedAvailabilities.length > 0 && variant) {
                const isInStock = variant.quantity > 0;
                if (selectedAvailabilities.includes('In Stock') && !isInStock) return false;
                if (selectedAvailabilities.includes('Out of Stock') && isInStock) return false;
            }

            return true;
        });
    }, [
        products,
        title,
        selectedBrands,
        selectedFlavors,
        selectedGoals,
        selectedGenders,
        selectedPriceRanges,
        selectedAvailabilities,
        priceRanges
    ]);

    // Pagination logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

    const handleFilterChange = (filterType, value) => {
        const setters = {
            brands: setSelectedBrands,
            flavors: setSelectedFlavors,
            goals: setSelectedGoals,
            genders: setSelectedGenders,
            priceRanges: setSelectedPriceRanges,
            availabilities: setSelectedAvailabilities
        };

        const stateSetters = setters[filterType];
        if (!stateSetters) return;

        stateSetters(prev =>
            prev.includes(value)
                ? prev.filter(v => v !== value)
                : [...prev, value]
        );
        setCurrentPage(1);
    };

    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const sidebarController = () => setActive(!active);

    if (loading) return <div className="text-center py-5">Loading products...</div>;
    if (error) return <div className="text-center py-5 text-danger">Error: {error}</div>;
    if (filteredProducts.length === 0) return (
        <div className="text-center py-5">
            No products found in the {title.replace(/([a-z])([A-Z])/g, '$1 $2')} category
        </div>
    );
    return (
        <section className="shop">
            <div className={`side-overlay ${active && "show"}`}></div>
            <div className="container-fluid w-fluid">
                <div className="row my-18">
                    {[0].map((position) => {
                        const image = megaImages.find(img => img.position === position);
                        return (
                            <div className="col-lg-12  rounded-10 " key={position}>
                                {image ? (
                                    <img
                                        src={`${process.env.REACT_APP_API_BASE_URL}${image.imageUrl}`}
                                        alt={`Banner 2 - Position ${position}`}
                                        className='img-fluid rounded-10'
                                        style={{ width: '100%', maxHeight: '80px' }} // Adjust 150px as needed
                                    />
                                ) : (
                                    <div className='abovedeal-gray'></div>
                                )}
                            </div>
                        );
                    })}
                </div>
                <div className="row mt-16">
                    {/* Sidebar Start */}
                    <div className="col-lg-2 px-0">
                        <div className={`shop-sidebar ${active && "active"}`}>
                            <button onClick={sidebarController}
                                type="button"
                                className="shop-sidebar__close d-lg-none d-flex w-32 h-32 flex-center border border-gray-100 rounded-circle hover-bg-main-600 position-absolute inset-inline-end-0 me-10 mt-8 hover-text-white hover-border-main-600"
                            >
                                <i className="ph ph-x" />
                            </button>
                            <div className="shop-sidebar__box border border-gray-100 rounded-8 ">
                                <h6 className="bg-color-blue border-gray-100 text-white fs-18 ps-20 py-20 rounded-top popins-600 mb-0">
                                    Filters
                                </h6>
                                <div className="accordion filter-accordion" id="accordionExample">
                                    {/* Brands Filter */}
                                    <div className="accordion-item">
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed popins-500 fs-18"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseBrands"
                                                aria-expanded="false"
                                                aria-controls="collapseBrands">
                                                Brands
                                            </button>
                                        </h2>
                                        <div id="collapseBrands" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                {Object.entries(filterCounts.brands)
                                                    .sort((a, b) => b[1] - a[1]) // Sort by count descending
                                                    .map(([brand, count], index) => (
                                                        <div className="form-check" key={`brand-${index}`}>
                                                            <input
                                                                className="form-check-input"
                                                                type="checkbox"
                                                                checked={selectedBrands.includes(brand)}
                                                                onChange={() => handleFilterChange('brands', brand)}
                                                                id={`brand-${index}`}
                                                            />
                                                            <label
                                                                className="form-check-label filter-item-text-color fs-16 Popins-400"
                                                                htmlFor={`brand-${index}`}
                                                            >
                                                                {brand} ({count})
                                                            </label>
                                                        </div>
                                                    ))
                                                }
                                            </div>
                                        </div>
                                    </div>

                                    {/* Flavors Filter */}
                                    <div className="accordion-item">
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed popins-500 fs-18"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseFlavors"
                                                aria-expanded="false"
                                                aria-controls="collapseFlavors">
                                                Flavours
                                            </button>
                                        </h2>
                                        <div id="collapseFlavors" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                {Object.entries(filterCounts.flavors).map(([flavor, count], index) => (
                                                    <div className="form-check" key={index}>
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            checked={selectedFlavors.includes(flavor)}
                                                            onChange={() => handleFilterChange('flavors', flavor)}
                                                            id={`flavor-${index}`}
                                                        />
                                                        <label className="form-check-label filter-item-text-color fs-16 Popins-400"
                                                            htmlFor={`flavor-${index}`}>
                                                            {flavor} ({count})
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Goals Filter */}
                                    <div className="accordion-item">
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed popins-500 fs-18"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseGoals"
                                                aria-expanded="false"
                                                aria-controls="collapseGoals">
                                                Goals
                                            </button>
                                        </h2>
                                        <div id="collapseGoals" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                {Object.entries(filterCounts.goals).map(([goal, count], index) => (
                                                    <div className="form-check" key={index}>
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            checked={selectedGoals.includes(goal)}
                                                            onChange={() => handleFilterChange('goals', goal)}
                                                            id={`goal-${index}`}
                                                        />
                                                        <label className="form-check-label filter-item-text-color fs-16 Popins-400"
                                                            htmlFor={`goal-${index}`}>
                                                            {goal} ({count})
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Gender Filter */}
                                    <div className="accordion-item">
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed popins-500 fs-18"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseGender"
                                                aria-expanded="false"
                                                aria-controls="collapseGender">
                                                Gender
                                            </button>
                                        </h2>
                                        <div id="collapseGender" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                {Object.entries(filterCounts.genders).map(([gender, count], index) => (
                                                    <div className="form-check" key={index}>
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            checked={selectedGenders.includes(gender)}
                                                            onChange={() => handleFilterChange('genders', gender)}
                                                            id={`gender-${index}`}
                                                        />
                                                        <label className="form-check-label filter-item-text-color fs-16 Popins-400"
                                                            htmlFor={`gender-${index}`}>
                                                            {gender} ({count})
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Price Filter */}
                                    <div className="accordion-item">
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed popins-500 fs-18"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapsePrice"
                                                aria-expanded="false"
                                                aria-controls="collapsePrice">
                                                Price
                                            </button>
                                        </h2>
                                        <div id="collapsePrice" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                {priceRanges.map((range, index) => (
                                                    <div className="form-check" key={index}>
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            checked={selectedPriceRanges.includes(range.label)}
                                                            onChange={() => handleFilterChange('priceRanges', range.label)}
                                                            id={`price-${index}`}
                                                        />
                                                        <label className="form-check-label filter-item-text-color fs-16 Popins-400"
                                                            htmlFor={`price-${index}`}>
                                                            {range.label} ({filterCounts.priceRanges[range.label] || 0})
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Availability Filter */}
                                    <div className="accordion-item">
                                        <h2 className="accordion-header">
                                            <button className="accordion-button collapsed popins-500 fs-18"
                                                type="button"
                                                data-bs-toggle="collapse"
                                                data-bs-target="#collapseAvailability"
                                                aria-expanded="false"
                                                aria-controls="collapseAvailability">
                                                Availability
                                            </button>
                                        </h2>
                                        <div id="collapseAvailability" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                {Object.entries(filterCounts.availabilities).map(([availability, count], index) => (
                                                    <div className="form-check" key={index}>
                                                        <input
                                                            className="form-check-input"
                                                            type="checkbox"
                                                            checked={selectedAvailabilities.includes(availability)}
                                                            onChange={() => handleFilterChange('availabilities', availability)}
                                                            id={`availability-${index}`}
                                                        />
                                                        <label className="form-check-label filter-item-text-color fs-16 Popins-400"
                                                            htmlFor={`availability-${index}`}>
                                                            {availability} ({count})
                                                        </label>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Content Start */}
                    <div className="col-lg-10">
                        <div className={`list-grid-wrapper ${grid && "list-view"}`}>
                            <div className="row">
                                {currentProducts.map((product) => {
                                    const variant = product.variants?.[0] || {};
                                    const hasDiscount = variant.discountPrice > 0;
                                    const discountPercentage = variant.originalPrice && variant.discountPrice
                                        ? Math.round(((variant.originalPrice - variant.discountPrice) / variant.originalPrice) * 100)
                                        : 0;

                                    return (
                                        <div className="col-lg-3 col-md-6  mb-4" key={product._id}>
                                            <div className="product-card h-100 p-9 border border-gray-100 hover-border-main-600 rounded-10 position-relative ">
                                                <Link
                                                    to={`/uniprod/${product._id}`}
                                                    className="product-card__thumb flex-center rounded-8 position-relative"
                                                >
                                                    {discountPercentage > 0 && (
                                                        <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                                                            -{discountPercentage}%
                                                        </span>
                                                    )}
                                                    <img
                                                        src={`${process.env.REACT_APP_API_BASE_URL}${variant.images?.[0] || ''}`}
                                                        alt={product.productName}
                                                        className="img-fluid"
                                                        style={{
                                                            maxHeight: '200px',
                                                            objectFit: 'contain',
                                                            width: 'auto',
                                                            maxWidth: '100%'
                                                        }}
                                                        onError={(e) => {
                                                            e.target.src = '/path/to/placeholder-image.png';
                                                        }}
                                                    />
                                                </Link>
                                                <div className="product-card__content mt-12">
                                                    <div className="flex-align mb-5 mt-16 gap-6">
                                                        <span className="text-xs fw-medium text-gray-500">{product.rating || '0'}</span>
                                                        <span className="text-15 fw-medium text-warning-600 d-flex">
                                                            <i className="ph-fill ph-star" />
                                                        </span>
                                                        <span className="text-xs fw-medium text-gray-500">({product.reviews || '0'})</span>
                                                    </div>
                                                    <div className="flex-align gap-4">
                                                        <span className="text-main-600 text-md d-flex">
                                                            <i className="ph-fill ph-storefront color-blue" />
                                                        </span>
                                                        <span className="text-gray-500 text-xs">
                                                            {product.brand || 'NutritionSouq.com'}
                                                        </span>
                                                    </div>
                                                    <div className="product-card__price mt-5">
                                                        <span className="text-heading text-md fw-semibold me-8">
                                                            {formatPrice(hasDiscount ? variant.discountPrice : variant.originalPrice, currency)}
                                                        </span>
                                                        {hasDiscount && (
                                                            <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                                                {formatPrice(variant.originalPrice, currency)}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                                                        <Link
                                                            to={`/product-details/${product._id}`}
                                                            className="link text-line-2"
                                                            tabIndex={0}
                                                        >
                                                            {product.productName}
                                                        </Link>
                                                    </h6>
                                                    <div className='d-flex'>
                                                        <div className='bg-color-blue rounded w-100 aed-mbl'>
                                                            <i className="ph ph-star text-white fs-18" />
                                                            <span className='text-white popins-500 fs-18 ms-3'>
                                                                {formatPrice(variant.memberPrice, currency)}
                                                            </span>
                                                            <p className='text-white popins-500 fs-13 ps-22'>Member Price</p>
                                                        </div>
                                                    </div>
                                                    <div className='d-flex mt-13'>
                                                        <button
                                                            onClick={(e) => handleAddToCart(e, product, variant)}
                                                            className="product-card__cart bg-yellow text-heading hover-text-white py-5 w-75 rounded-8 flex-center gap-8"
                                                            tabIndex={0}
                                                        >
                                                            <i className="bi bi-cart3 fs-16" /> <span>Add To Cart</span>
                                                        </button>
                                                        <button
                                                            onClick={(e) => handleAddToWishlist(e, product, variant)}
                                                            className="product-card__cart px-11 bg-yellow text-heading hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                                            tabIndex={0}
                                                        >
                                                            <i className="bi bi-heart fs-16" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Pagination */}
                        {totalPages > 1 && (
                            <ul className="pagination flex-center flex-wrap gap-16 mt-30">
                                <li className="page-item">
                                    <button
                                        className={`page-link h-64 w-64 flex-center text-xxl rounded-8 fw-medium text-neutral-600 border border-gray-100 ${currentPage === 1 ? 'disabled' : ''}`}
                                        onClick={() => paginate(currentPage - 1)}
                                        disabled={currentPage === 1}
                                    >
                                        <i className="ph-bold ph-arrow-left" />
                                    </button>
                                </li>

                                {[...Array(totalPages).keys()].map(number => (
                                    <li className={`page-item ${currentPage === number + 1 ? 'active' : ''}`} key={number}>
                                        <button
                                            className="page-link h-64 w-64 flex-center text-md rounded-8 fw-medium text-neutral-600 border border-gray-100"
                                            onClick={() => paginate(number + 1)}
                                        >
                                            {number + 1}
                                        </button>
                                    </li>
                                ))}

                                <li className="page-item">
                                    <button
                                        className={`page-link h-64 w-64 flex-center text-xxl rounded-8 fw-medium text-neutral-600 border border-gray-100 ${currentPage === totalPages ? 'disabled' : ''}`}
                                        onClick={() => paginate(currentPage + 1)}
                                        disabled={currentPage === totalPages}
                                    >
                                        <i className="ph-bold ph-arrow-right" />
                                    </button>
                                </li>
                            </ul>
                        )}
                    </div>
                </div>
            </div>
            <ToastContainer 
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </section>
    )
}

export default MegaDiscCompo;
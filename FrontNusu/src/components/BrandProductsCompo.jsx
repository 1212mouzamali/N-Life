import React, { useState, useEffect, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './Faq.css';
import "./HeaderOne.css";

const BrandProductsCompo = () => {
    const [searchParams] = useSearchParams();
    const brandParam = searchParams.get('brand');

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

    const { addToCart } = useCart();
    const navigate = useNavigate();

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

    const itemsPerPage = 12;

    const priceRanges = useMemo(() => [
        { label: "0-500", min: 0, max: 500 },
        { label: "500-1000", min: 500, max: 1000 },
        { label: "1000-2000", min: 1000, max: 2000 },
        { label: "2000-3000", min: 2000, max: 3000 }
    ], []);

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

    const normalizeBrand = (brand) => {
        return brand ? brand.toLowerCase().replace(/\s+/g, '-') : '';
    };

    const filterCounts = useMemo(() => {
        const counts = {
            brands: {},
            flavors: {},
            goals: {},
            genders: {},
            priceRanges: {},
            availabilities: { 'In Stock': 0, 'Out of Stock': 0 }
        };

        products.forEach(product => {
            if (brandParam) {
                const productBrand = normalizeBrand(product.brandName);
                if (productBrand !== brandParam) return;
            }

            const brand = product.brandName || 'Unbranded';
            counts.brands[brand] = (counts.brands[brand] || 0) + 1;

            if (product.variants && product.variants.length > 0) {
                product.variants.forEach(variant => {
                    if (variant.flavor) {
                        counts.flavors[variant.flavor] = (counts.flavors[variant.flavor] || 0) + 1;
                    }
                });
            }

            if (product.goals) {
                counts.goals[product.goals] = (counts.goals[product.goals] || 0) + 1;
            }

            if (product.gender) {
                counts.genders[product.gender] = (counts.genders[product.gender] || 0) + 1;
            }

            const variant = product.variants?.[0];
            if (variant) {
                const price = variant.discountPrice || variant.originalPrice;
                priceRanges.forEach(range => {
                    if (price >= range.min && price < range.max) {
                        counts.priceRanges[range.label] = (counts.priceRanges[range.label] || 0) + 1;
                    }
                });

                const key = variant.quantity > 0 ? 'In Stock' : 'Out of Stock';
                counts.availabilities[key] = (counts.availabilities[key] || 0) + 1;
            }
        });

        return counts;
    }, [products, brandParam, priceRanges]);

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            if (brandParam) {
                const productBrand = normalizeBrand(product.brandName);
                if (productBrand !== brandParam) return false;
            }

            const variant = product.variants?.[0];

            if (selectedBrands.length > 0 &&
                (!product.brandName || !selectedBrands.includes(product.brandName))) {
                return false;
            }

            if (selectedFlavors.length > 0) {
                const hasMatchingFlavor = product.variants?.some(variant =>
                    variant.flavor && selectedFlavors.includes(variant.flavor)
                );
                if (!hasMatchingFlavor) return false;
            }

            if (selectedGoals.length > 0 &&
                (!product.goals || !selectedGoals.includes(product.goals))) {
                return false;
            }

            if (selectedGenders.length > 0 &&
                (!product.gender || !selectedGenders.includes(product.gender))) {
                return false;
            }

            if (selectedPriceRanges.length > 0 && variant) {
                const price = variant.discountPrice || variant.originalPrice;
                const inRange = selectedPriceRanges.some(rangeLabel => {
                    const range = priceRanges.find(r => r.label === rangeLabel);
                    return price >= range.min && price < range.max;
                });
                if (!inRange) return false;
            }

            if (selectedAvailabilities.length > 0 && variant) {
                const isInStock = variant.quantity > 0;
                if (selectedAvailabilities.includes('In Stock') && !isInStock) return false;
                if (selectedAvailabilities.includes('Out of Stock') && isInStock) return false;
            }

            return true;
        });
    }, [
        products,
        brandParam,
        selectedBrands,
        selectedFlavors,
        selectedGoals,
        selectedGenders,
        selectedPriceRanges,
        selectedAvailabilities,
        priceRanges
    ]);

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
    if (filteredProducts.length === 0) {
        return (
            <div className="text-center py-5">
                {brandParam
                    ? `No products found for brand "${brandParam.replace(/-/g, ' ')}"`
                    : 'No products found'}
            </div>
        );
    }

    return (
        <section className="shop">
            <div className={`side-overlay ${active && "show"}`}></div>
            <div className="container-fluid w-fluid">
                <div className="row mt-16">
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


                    <div className="col-lg-10">
                        <div className={`list-grid-wrapper ${grid && "list-view"}`}>
                            <div className="row">
                                {currentProducts.map((product) => {
                                    const variant = product.variants?.[0] || {};
                                    const discountPercentage = variant.originalPrice && variant.discountPrice
                                        ? Math.round(((variant.originalPrice - variant.discountPrice) / variant.originalPrice) * 100)
                                        : 0;

                                    return (
                                        <div className="col-lg-3 col-6 px-1 mb-4" key={product._id}>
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
                                                            AED {variant.discountPrice?.toFixed(2) || variant.originalPrice?.toFixed(2) || '0.00'}
                                                        </span>
                                                        {variant.discountPrice && variant.originalPrice && (
                                                            <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                                                                AED {variant.originalPrice.toFixed(2)}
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
                                                                AED {variant.memberPrice?.toFixed(2) || '0.00'}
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
                                                        <Link
                                                            to="/wishlist"
                                                            className="product-card__cart px-11 bg-yellow text-heading hover-text-white py-9 ms-8 w-25 rounded-8 flex-center gap-8 fw-medium"
                                                            tabIndex={0}
                                                        >
                                                            <i className="bi bi-heart fs-16" />
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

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
        </section>
    );
};

export default BrandProductsCompo;
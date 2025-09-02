
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import NutritionFacts from './NutritionFacts';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import './Faq.css';
import './productshow.css';

const UniProdShowCompo = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/single-products/${id}`);
        setProduct(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);



  const handleAddToCart = (e, product, variant) => {
    e.preventDefault();
    addToCart({
      ...product,
      image: `${process.env.REACT_APP_API_BASE_URL}${variant.images[0]}`
    }, variant);
    navigate('/cart');
  };

  const handleQuantityChange = (action) => {
    if (action === 'increment') {
      setQuantity(prev => prev + 1);
    } else if (action === 'decrement' && quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  if (loading) return <div className="text-center py-5">Loading product...</div>;
  if (!product) return <div className="text-center py-5">Product not found</div>;

  const variant = product.variants[selectedVariant];
  const hasDiscount = variant.discountPrice > 0;
  const discountPercentage = hasDiscount
    ? Math.round(((variant.originalPrice - variant.discountPrice) / variant.originalPrice) * 100)
    : 0;
  const discountMemberPercentage = hasDiscount
    ? Math.round(((variant.originalPrice - variant.memberPrice) / variant.originalPrice) * 100)
    : 0;




  const formatSpecifications = (specs) => {
    if (!specs) return null;

    // Split by common delimiters but preserve key-value pairs
    const items = specs.split(/(?=\b(?:Barcode|Item No|Dimensions|Weight|Categories|Country Of Origin):)/);

    return items.map((item, index) => {
      if (!item.trim()) return null;

      const [key, ...valueParts] = item.split(':');
      const value = valueParts.join(':').trim();

      return (
        <div key={index} className="spec-item mb-2">
          <span className="spec-key color-bl Popins-md me-2 mt-5"><span className='bg-lightblue border-0 rouded-pill'> <i class="bi bi-check color-blue"></i></span> {key.trim()}:</span>
          <span className="spec-value color-bl Popins-md mt-5">{value}</span>
        </div>
      );
    });
  };





  return (
    <div className="container-fluid w-fluid mt-16 py-5">
      <div className="row ">
        <div className="col-lg-9 rounded ">
          <div className="row">
            <div className="col-lg-5 border mx-auto align-self-start flex-center me-14 py-40 show-product-img-col rounded-10">
              <img
                src={`${process.env.REACT_APP_API_BASE_URL}${variant.images[0]}`}
                alt={product.productName}
                className="img-fluid"
                style={{ Height: '300px', width:'199px' }}
              />

            </div>
            <div className="col-lg-7 border   rounded-10 py-20">
              <p className='offerEndBg text-center fs-20 text-white Popins-smbd pt-16 pb-16 rounded-end'>Hurry up! Offer ends at <span className='date-color'>December 15,{variant.offerendDate}</span></p>
              <div className="row mt-3 ">
                <div className="col-4">
                  <p className='Popins-400 fs-14'>
                    Brand: <span className='color-blue'>{product.brandName || 'NutritionSouq.com'}</span>
                  </p>
                </div>
                <div className="col-1  text-center text-gray-500">|</div>
                <div className="col-7 ">
                  <div className="d-flex align-items-center gap-2">
                    <span className="fs-18 text-warning-600 ">
                      <i className="ph-fill ph-star mt-2" />
                    </span>
                    <span className="fs-14 color-bl ">
                      {product.rating?.toFixed(1) || '4.7'} star rating
                    </span>
                    <span className="fs-14 text-gray-500">
                      ({product.reviews || '21,671'})
                    </span>
                  </div>
                </div>

                <div className="col-12 my-10">
                  <p className="fs-24 Popins-smbd   color-bl">{product.productName}</p>
                </div>

                {/* Variant selection */}
                {product.variants.length > 1 && (
                  <div className="col-12 mb-3">
                    <p className="fw-semibold">Available Variants:</p>
                    <div className="d-flex flex-wrap gap-2">
                      {product.variants.map((v, index) => (
                        <button
                          key={index}
                          className={`btn btn-sm ${selectedVariant === index ? 'btn-primary' : 'btn-outline-primary'}`}
                          onClick={() => setSelectedVariant(index)}
                        >
                          {v.name || `${product.productName} - Variant ${index + 1}`}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="col-md-6 my-3 ">
                  <div className="border rounded-3  py-5 px-10">
                    <p className='seal-red Popins-smbd text-lg-end'>
                      <img src="/assets/images/logo/g.png" alt="" className='img-fluid me-5' />
                      {/* <i className="ph ph-seal-percent fs-5 me-2"></i> */}
                      {hasDiscount && `-${discountPercentage}% OFF `}
                      <span className='fs-24 Popins-smbd color-bl'>
                        AED {hasDiscount ? variant.discountPrice : variant.originalPrice}
                      </span>
                    </p>
                    {hasDiscount && (
                      <p className='text-lg-end '>
                        <del className=" Popins-smbd fs-20 ">AED {variant.originalPrice}</del>
                      </p>
                    )}
                  </div>
                </div>
                <div className="col-md-6 my-3  ">
                  <div className=" rounded-3 py-6 px-10 bg-lightblue">
                    <p className='seal-red  text-lg-end Popins-smbd'>
                      <img src="/assets/images/logo/g.png" alt="" className='img-fluid me-5' />
                      {hasDiscount && `-${discountMemberPercentage}% OFF `}
                      <span className='fs-24 Popins-smbd color-bl'>
                        AED {variant.memberPrice}
                      </span>
                    </p>
                    <p className='text-lg-end color-blue Popins-md '>
                      Member Price
                    </p>

                  </div>
                </div>
                <hr className="my-4" />
                <p className='fs-18 Popins-smbd color-bl my-10'>Size</p>
                <div className='d-flex'>
                  <p className='border rounded px-8 py-5 text-white bg-color-blue'>{variant.size}</p>
                  <p className='border rounded px-8 py-5 color-bl mx-5'>4 LB</p>
                  <p className='border rounded px-8 py-5 color-bl'>5 LB</p>
                  <p className='border rounded px-8 py-5 color-bl mx-5'>10 LB</p>
                </div>
                <p className='fs-18 Popins-smbd color-bl my-10'>Flavor</p>
                <div className='d-flex flex-wrap'>
                  <p className='border rounded px-8 py-5 text-white bg-color-blue'>{variant.flavor}</p>
                  <p className='border rounded px-8 py-5 color-bl mx-5'>Vanilla Ice Cream</p>
                  <p className='border rounded px-8 py-5 color-bl'>Chocolate</p>
                  <p className='border rounded px-8 py-5 color-bl mx-5'>Delicious Strawberry</p>

                </div>
                <p className='my-10'>{formatSpecifications(product.specifications)}</p>
              </div>
            </div>
          </div>
          <div className="row mt-16 d-none d-lg-flex">
            <div className="col-lg-12  px-0 border rounded pb-24">
              <Tabs defaultActiveKey="overview" id="product-tabs" className="mb-3 single-product-tab">
                <Tab eventKey="overview" title="Product Overview">
                  <div className="p-3">
                    <p className="Popins-smbd color-bl fs-24 py-20 ps-20">Product Description</p>
                    <p className="mb-4 color-bl px-20">{product.productOverview
                      || 'No description available.'}</p>

                    {product.features && product.features.length > 0 && (
                      <div>
                        {product.features.map((feature, index) => (
                          <div key={index} className='d-flex align-items-center mb-2'>
                            <i className="bi bi-check-lg combo-uni rounded-pill px-2 fs-5 color-blue me-2"></i>
                            <span className="Popins-500 fs-16 color-bl">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </Tab>

                <Tab eventKey="usage" title="How to Use ">
                  <p className="Popins-smbd color-bl fs-24 py-20 ps-20">How to Use</p>
                  <div className="color-bl px-20">

                    {product.howToUse ? (
                      <div dangerouslySetInnerHTML={{ __html: product.howToUse }} />
                    ) : (
                      <p>Usage instructions not available.</p>
                    )}
                  </div>
                </Tab>

                <Tab eventKey="notes" title="Health Notes">
                  <p className="Popins-smbd color-bl fs-24 py-20 ps-20">Health Notes</p>
                  <div className="px-20 color-bl">
                    {product.healthNotes ? (
                      <div dangerouslySetInnerHTML={{ __html: product.healthNotes }} />
                    ) : (
                      <p>Health notes not available.</p>
                    )}
                  </div>
                </Tab>

                <Tab eventKey="specs" title="Specifications">
                  <div className="px-20">
                    <p className='my-10'>{formatSpecifications(product.specifications)}</p>
                  </div>
                </Tab>
              </Tabs>
            </div>


          </div>
          <div className="d-lg-none  mt-44">
            <div class="accordion footer-accordion" id="mobileMenuAccordion">
              <div class="accordion-item">
                <p class="accordion-header">
                  <button class="footer-accordion-button text-white bg-color-blue py-14 fs-20 Popins-smbd" type="button" data-bs-toggle="collapse" data-bs-target="#collapseAccount">
                    Product Overview
                    <span class="custom-toggle-icon">+</span>
                  </button>
                </p>
                <div id="collapseAccount" class="accordion-collapse collapse show">
                  <div class="accordion-body">
                    <div className="p-3">
                      <p className="Popins-smbd color-bl fs-24 py-10 ">Product Description</p>
                      <p className="mb-4 color-bl ">{product.productOverview
                        || 'No description available.'}</p>

                      {product.features && product.features.length > 0 && (
                        <div>
                          {product.features.map((feature, index) => (
                            <div key={index} className='d-flex align-items-center mb-2'>
                              <i className="bi bi-check-lg combo-uni rounded-pill px-2 fs-5 color-blue me-2"></i>
                              <span className="Popins-500 fs-16 color-bl">{feature}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>


              <div class="accordion-item">
                <p class="accordion-header">
                  <button class="footer-accordion-button collapsed text-white bg-color-blue py-14 fs-20 Popins-smbd" type="button" data-bs-toggle="collapse" data-bs-target="#collapsePromotions">
                    How to Use
                    <span class="custom-toggle-icon">+</span>
                  </button>
                </p>
                <div id="collapsePromotions" class="accordion-collapse collapse">
                  <div class="accordion-body">
                    <p className="Popins-smbd color-bl fs-24 py-10 ">How to Use</p>
                    <div className="color-bl ">

                      {product.howToUse ? (
                        <div dangerouslySetInnerHTML={{ __html: product.howToUse }} />
                      ) : (
                        <p>Usage instructions not available.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div class="accordion-item">
                <p class="accordion-header">
                  <button class="footer-accordion-button collapsed text-white bg-color-blue py-14 fs-20 Popins-smbd" type="button" data-bs-toggle="collapse" data-bs-target="#collapseCategories">
                    Health Notes
                    <span class="custom-toggle-icon">+</span>
                  </button>
                </p>
                <div id="collapseCategories" class="accordion-collapse collapse">
                  <div class="accordion-body">
                    <p className="Popins-smbd color-bl fs-24 py-10 ">Health Notes</p>
                    <div className=" color-bl">
                      {product.healthNotes ? (
                        <div dangerouslySetInnerHTML={{ __html: product.healthNotes }} />
                      ) : (
                        <p>Health notes not available.</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div class="accordion-item">
                <p class="accordion-header ">
                  <button class="footer-accordion-button collapsed text-white bg-color-blue py-14 fs-20 Popins-smbd" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOrders">
                    Specification
                    <span class="custom-toggle-icon">+</span>
                  </button>
                </p>
                <div id="collapseOrders" class="accordion-collapse collapse">
                  <div class="accordion-body">
                    <div >
                      <p className='my-10'>{formatSpecifications(product.specifications)}</p>
                    </div>
                  </div>
                </div>
              </div>


            </div>
          </div>




        </div>
        <div className="col-md-3 align-self-start">
          <div className="border rounded-3 p-8 rounded-8">
            <Link
              to="#"
              onClick={(e) => handleAddToCart(e, product, variant)}
              className="product-card__cart bg-color-blue text-white py-8 px-24 text-center   rounded-8 flex-center gap-8 fw-medium"
              tabIndex={0}
            >
              <i className="ph ph-shopping-cart fs-4" /> Add To Cart
            </Link>

            <Link
              to='https://wa.me/971566638811'
              target='_blank'
              rel='noopener noreferrer'
              className='uni-prod-whorder rounded-10 color-blue mt-5  fs-16 py-7  flex-align gap-4 justify-content-center  d-lg-flex  Popins-500'
            >
              <div>
                <i class="bi bi-whatsapp fs-18"></i>
              </div>
              Order on WhatsApp
            </Link>
          </div>
          <div className='border rounded p-5 mt-4'>
            <p className='fs-24 color-bl fw-semibold'>Nutrition Facts </p>
            <p className='fs-20 fw-semibold color-bl nufacts-borderbm'>{variant.flavor}: {variant.size} </p>
            <NutritionFacts htmlContent={product.nutritionFacts} />
          </div>

        </div>
      </div>


    </div>
  );
};

export default UniProdShowCompo;








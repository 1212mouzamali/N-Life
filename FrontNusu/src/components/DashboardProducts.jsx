import React, { useState, useEffect,useContext  } from 'react';
import AddSingleProduct from './AddSingleProduct';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import './HeaderOne.css';
import './dashboard.css';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';
import AddComboProduct from './AddComboProduct';
import { CurrencyContext } from '../context/CurrencyContext';
import axios from 'axios';
import Pagination from 'react-bootstrap/Pagination';

const DashboardProducts = () => {
  const [products, setProducts] = useState([]);
  const [comboProducts, setComboProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currency } = useContext(CurrencyContext);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showCombo, setShowCombo] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [exchangeRate, setExchangeRate] = useState(0.2723);
  const [editFormData, setEditFormData] = useState({
    originalPrice: 0,
    discountPrice: 0,
    memberPrice: 0,
    quantity: 0
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [activeTab, setActiveTab] = useState('single');
  const productsPerPage = 10;

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const [singleResponse, comboResponse] = await Promise.all([
        axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/single-products`),
        axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/combo-products`)
      ]);
      setProducts(singleResponse.data);
      setComboProducts(comboResponse.data);
      setFilteredProducts(activeTab === 'single' ? singleResponse.data : comboResponse.data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
      console.error('Error fetching products:', err);
    }
  };

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        const endpoint = activeTab === 'single'
          ? `${process.env.REACT_APP_API_BASE_URL}/api/single-products/${productId}`
          : `${process.env.REACT_APP_API_BASE_URL}/api/combo-products/${productId}`;

        await axios.delete(endpoint);
        fetchProducts();
       blueToast('Product deleted successfully');
      } catch (err) {
        console.error('Error deleting product:', err);
        errorToast('Failed to delete product');
      }
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);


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

   const formatPrice = (price) => {
    if (price === undefined || price === null) return currency === 'USD' ? '$0.00' : '0.00 AED';
    const value = currency === 'USD' ? price * exchangeRate : price;
    return currency === 'USD'
      ? `$${value.toFixed(2)}`
      : `${value.toFixed(2)} AED`;
  };

  const handleUpdateProduct = async () => {
    try {
      const endpoint = activeTab === 'single'
        ? `${process.env.REACT_APP_API_BASE_URL}/api/single-products/${editingProduct._id}`
        : `${process.env.REACT_APP_API_BASE_URL}/api/combo-products/${editingProduct._id}`;

      await axios.put(endpoint, {
        variant: {
          ...editFormData
        }
      });

      fetchProducts();
      setShowEditModal(false);
     blueToast('Product updated successfully');
    } catch (err) {
      console.error('Error updating product:', err);
      errorToast('Failed to update product');
    }
  };

  // Handle edit button click
  const handleEditClick = (product) => {
    const variant = activeTab === 'combo' ? product : product.variants[0];
    setEditingProduct(product);
    setEditFormData({
      originalPrice: variant.originalPrice,
      discountPrice: variant.discountPrice,
      memberPrice: variant.memberPrice || 0,
      quantity: variant.quantity
    });
    setShowEditModal(true);
  };

  // Handle form input changes
  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || 0
    }));
  };

  // Update filtered products when tab changes
  useEffect(() => {
    const sourceArray = activeTab === 'single' ? products : comboProducts;
    if (searchTerm.trim() === '') {
      setFilteredProducts(sourceArray);
    } else {
      const filtered = sourceArray.filter(product =>
        product.productName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
    setCurrentPage(1);
  }, [activeTab, products, comboProducts]);

  // Search functionality
  useEffect(() => {
    const sourceArray = activeTab === 'single' ? products : comboProducts;
    if (searchTerm.trim() === '') {
      setFilteredProducts(sourceArray);
      setCurrentPage(1);
    } else {
      const filtered = sourceArray.filter(product =>
        product.productName.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filtered);
      setCurrentPage(1);
    }
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
  };

  const handleShowModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
  };

  const handleAddProductClick = () => {
    setShowAddProduct(true);
  };

  const handleBackToDashboard = () => {
    setShowAddProduct(false);
    fetchProducts();
  };

  const handleComboClick = () => {
    setShowCombo(true);
  };

  const handleBackToCombo = () => {
    setShowCombo(false);
    fetchProducts();
  };

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) return <div className="text-center py-5">Loading products...</div>;
  if (error) return <div className="text-center py-5 text-danger">Error: {error}</div>;

  if (showAddProduct) {
    return (
      <div>
        <AddSingleProduct />
        <div className='text-center my-32'>
          <button onClick={handleBackToDashboard} className="btn btn-primary mb-3">
            Back to Product Page
          </button>
        </div>
      </div>
    );
  }

  if (showCombo) {
    return (
      <div>
        <AddComboProduct />
        <div className='text-center my-13'>
          <button onClick={handleBackToCombo} className="btn btn-primary mb-3">
            Back to Product Page
          </button>
        </div>
      </div>
    );
  }

  // Edit Modal Component
  const renderEditModal = () => (
    <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
      <Modal.Header closeButton>
        <Modal.Title>Edit Product</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="form-group">
          <label>Original Price (AED)</label>
          <input
            type="number"
            className="form-control"
            name="originalPrice"
            value={editFormData.originalPrice}
            onChange={handleEditInputChange}
          />
        </div>
        <div className="form-group mt-3">
          <label>Discount Price (AED)</label>
          <input
            type="number"
            className="form-control"
            name="discountPrice"
            value={editFormData.discountPrice}
            onChange={handleEditInputChange}
          />
        </div>
        <div className="form-group mt-3">
          <label>Member Price (AED)</label>
          <input
            type="number"
            className="form-control"
            name="memberPrice"
            value={editFormData.memberPrice}
            onChange={handleEditInputChange}
            disabled={activeTab === 'combo'}
          />
        </div>
        <div className="form-group mt-3">
          <label>Quantity</label>
          <input
            type="number"
            className="form-control"
            name="quantity"
            value={editFormData.quantity}
            onChange={handleEditInputChange}
          />
        </div>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShowEditModal(false)}>
          Cancel
        </Button>
        <Button variant="primary" onClick={handleUpdateProduct}>
          Update
        </Button>
      </Modal.Footer>
    </Modal>
  );

  const renderProductModal = () => {
    if (!selectedProduct) return null;

    const isCombo = activeTab === 'combo';
    const variant = isCombo ? selectedProduct : selectedProduct.variants[0];
    const hasDiscount = variant.discountPrice > 0;
    const discountPercentage = hasDiscount
      ? Math.round(((variant.originalPrice - variant.discountPrice) / variant.originalPrice) * 100)
      : 0;

    return (
      <Modal show={showModal} onHide={handleCloseModal} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{selectedProduct.productName}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            <div className="col-md-6">
              <div className="product-card__thumb flex-center rounded-8 position-relative">
                {hasDiscount && (
                  <span className="product-card__badge bg-danger-600 px-8 py-4 text-sm text-white position-absolute inset-inline-start-0 inset-block-start-0">
                    -{discountPercentage}%
                  </span>
                )}
                <img
                  src={`${process.env.REACT_APP_API_BASE_URL}${isCombo ? variant.image : variant.images[0]}`}
                  alt={selectedProduct.productName}
                  className="w-100"
                />
              </div>
            </div>
            <div className="col-md-6">
              <div className="flex-align mb-5 mt-16 gap-6">
                <span className="text-xs fw-medium text-gray-500">{selectedProduct.rating?.toFixed(1) || '4.8'}</span>
                <span className="text-15 fw-medium text-warning-600 d-flex">
                  <i className="ph-fill ph-star" />
                </span>
                <span className="text-xs fw-medium text-gray-500">({selectedProduct.reviews || '12k'})</span>
              </div>
              <div className="flex-align gap-4">
                <span className="text-main-600 text-md d-flex">
                  <i className="ph-fill ph-storefront color-blue" />
                </span>
                <span className="text-gray-500 text-xs">
                  By {selectedProduct.brandName || 'NutritionSouq.com'}
                </span>
              </div>
              <div className="product-card__price mt-5">
                <span className="text-heading text-md fw-semibold me-8">
                  AED {hasDiscount ? variant.discountPrice : variant.originalPrice}
                </span>
                {hasDiscount && (
                  <span className="text-gray-400 text-md fw-semibold text-decoration-line-through">
                    AED {variant.originalPrice}
                  </span>
                )}
              </div>
              <h6 className="title popins-500 fs-16 color-bl mt-5 mb-8">
                {selectedProduct.productName}
              </h6>

              {!isCombo && (
                <div className='d-flex'>
                  <div className='bg-color-blue rounded w-100 aed'>
                    <i className="ph ph-star text-white fs-18" />
                    <span className='text-white popins-500 fs-18 ms-3'>AED {variant.memberPrice}</span>
                    <p className='text-white popins-500 fs-13 ps-22'>Member Price</p>
                  </div>
                </div>
              )}

              {isCombo && (
                <div className="mt-4">
                  <h6>Included Products:</h6>
                  <ul>
                    {selectedProduct.includedProducts?.map((prod, index) => (
                      <li key={index}>{prod.name} (Qty: {prod.quantity})</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseModal}>
            Close
          </Button>
          <button
            className='delete'
            onClick={() => {
              handleDeleteProduct(selectedProduct._id);
              handleCloseModal();
            }}
          >
            Delete
          </button>
        </Modal.Footer>
      </Modal>
    );
  };

  return (
    <div>
      <div className="container-fluid">
        <ToastContainer/>
        <div className="row border bg-white ">
          <div className='dash-circle rounded-pill col-2'></div>
          <div className='col'>
            <p className='faizan'>Faizan Ahmed</p>
            <p className='admin'>Admin</p>
          </div>
        </div>
        <div className="row">
          <p className='fs-24 color-bl Popins-smbd my-18'>Product List</p>
          <div className="col-12 rounded-8 p-18 bg-white">
            <div className="mb-3 mt-3">
              <Button
                variant={activeTab === 'single' ? 'primary' : 'outline-primary'}
                onClick={() => setActiveTab('single')}
                className="me-2 btn bg-color-blue"
              >
                View Single Products
              </Button>
              <Button
                variant={activeTab === 'combo' ? 'primary' : 'outline-primary'}
                onClick={() => setActiveTab('combo')}
                className='btn bg-color-blue'
              >
                View Combo Products
              </Button>
            </div>

            <form onSubmit={handleSearch}>
              <div className='container my-13 bg-white'>
                <div className="row ">
                  <div className="col-4">
                    <div className='position-relative'>
                      <input
                        type='text'
                        className='form-control py-8 px-20 '
                        placeholder='Search here...'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                      <button
                        type='submit'
                        className='w-48 h-48  rounded-circle flex-center text-xl text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-8'
                      >
                        <i className='ph ph-magnifying-glass text-dark' />
                      </button>
                    </div>
                  </div>
                  <div className="col-4 offset-4">
                    <button
                      className=' p-10 color-blue fs-14 Inter-700 add-product-btn'
                      onClick={handleAddProductClick}
                    >
                      Add Single Product
                    </button>
                    <button
                      className=' p-10 color-blue fs-14 Inter-700 add-product-btn ms-13 '
                      onClick={handleComboClick}
                    >
                      Add Combo Product
                    </button>
                  </div>
                </div>
              </div>
            </form>
            <table
              className="table table-striped table-borderless order-by-city-table-style"
              style={{
                '--bs-table-striped-bg': 'rgba(35, 119, 252, 0.1)'
              }}
            >
              <thead>
                <tr>
                  <th scope="col">Product ID</th>
                  <th scope="col">Product Name</th>
                  <th scope="col">Brand</th>
                  <th scope="col">Price</th>
                  <th scope="col">Quantity</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody className='table-body'>
                {currentProducts.length > 0 ? (
                  currentProducts.map((product) => {
                    const variant = activeTab === 'combo' ? product : product.variants[0];
                    return (
                      <tr key={product._id} className='rounded'>
                        <td>#{product._id.slice(-6).toUpperCase()}</td>
                        <td>
                          <div className="text-truncate" style={{ maxWidth: "150px" }}>
                            {product.productName.split(" ").slice(0, 5).join(" ")}
                            {product.productName.split(" ").length > 5 && "..."}
                          </div>
                        </td>
                        <td>{product.brandName || 'NutritionSouq'}</td>
                        <td>AED {variant.discountPrice > 0 ? variant.discountPrice : variant.originalPrice}</td>
                        <td>{variant.quantity || '1'}</td>
                        <td>{variant.quantity > 0 ? 'In-Stock' : 'Out of Stock'}</td>
                        <td>
                          <button

                            onClick={() => handleShowModal(product)}
                            className='view '
                          >
                            View Details
                          </button>
                          <button

                            className='delete mx-5'
                            onClick={() => handleDeleteProduct(product._id)}
                          >
                            Delete
                          </button>
                          <button

                            className='reply w-25'
                            onClick={() => handleEditClick(product)}
                          >
                            Edit
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      No products found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {filteredProducts.length > productsPerPage && (
              <div className="d-flex justify-content-center my-3">
                <Pagination>
                  <Pagination.Prev
                    onClick={() => setCurrentPage(prev => (prev > 1 ? prev - 1 : 1))}
                    disabled={currentPage === 1}
                  />
                  {Array.from({ length: totalPages }, (_, i) => (
                    <Pagination.Item
                      key={i + 1}
                      active={i + 1 === currentPage}
                      onClick={() => paginate(i + 1)}
                    >
                      {i + 1}
                    </Pagination.Item>
                  ))}
                  <Pagination.Next
                    onClick={() => setCurrentPage(prev => (prev < totalPages ? prev + 1 : totalPages))}
                    disabled={currentPage === totalPages}
                  />
                </Pagination>
              </div>
            )}
          </div>
        </div>
        <div className="row mt-32 border py-13 bg-white">
          <p className='order-footer text-center'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
        </div>
      </div>
      {renderProductModal()}
      {renderEditModal()}
    </div>
  );
};

export default DashboardProducts;
import React, { useState, useEffect } from 'react';
import AddBrand from './AddBrand';
import axios from 'axios';

const DashboardBrands = () => {
  const [dashBrands, setdashBrands] = useState([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchdashBrands = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/brand-products`);
      setdashBrands(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching brands:', err);
      setError('Failed to load brands');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchdashBrands();
  }, []);

  const handleSaveBrand = () => {
    fetchdashBrands();
    setShowAddProduct(false);
  };

  const handleAddProductClick = () => setShowAddProduct(true);
  const handleBackToDashboard = () => setShowAddProduct(false);

  // Filter brands based on search term
  const filteredBrands = dashBrands.filter(brand => 
    brand.brandName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (showAddProduct) {
    return (
      <div>
        <button onClick={handleBackToDashboard} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddBrand onSaveBrand={handleSaveBrand} />
      </div>
    );
  }

  return (
    <div>
      <div className="container-fluid">
        <div className="row border bg-white mb-32 ">
          <div className='dash-circle rounded-pill col-2'></div>
          <div className='col'>
            <p className='faizan'>Faizan Ahmed</p>
            <p className='admin'>Admin</p>
          </div>
        </div>
        <div className="row">
          <h3>Brand List</h3>
          <div className="col-12 rounded shadow-lg">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className='container my-13 bg-white'>
                <div className="row">
                  <div className="col-4">
                    <div className='position-relative'>
                      <input
                        type='text'
                        className='form-control py-8 px-20'
                        placeholder='Search here...'
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                      />
                      <button
                        type='submit'
                        className='w-48 h-48 rounded-circle flex-center text-xl text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-8'
                      >
                        <i className='ph ph-magnifying-glass text-dark' />
                      </button>
                    </div>
                  </div>
                  <div className="col-4 offset-4 text-end">
                    <button
                      className='btn btn-primary p-10 fs-14 Inter-700'
                      onClick={handleAddProductClick}
                    >
                      Add Brand
                    </button>
                  </div>
                </div>
              </div>
            </form>
            <table
              className="table table-striped table-borderless"
              style={{ '--bs-table-striped-bg': 'rgba(35, 119, 252, 0.1)' }}
            >
              <thead>
                <tr>
                  <th scope="col">Brand</th>
                  <th scope="col">Total Products</th>
                  <th scope="col">Total Quantity</th>
                  <th scope="col">Units Sold</th>
                  <th scope="col">Total Sales</th>
                  
                </tr>
              </thead>
              <tbody className='table-body'>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="text-center py-4">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="6" className="text-center text-danger py-4">
                      {error}
                    </td>
                  </tr>
                ) : filteredBrands.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-4">
                      No brands found
                    </td>
                  </tr>
                ) : (
                  filteredBrands.map((brand, index) => (
                    <tr key={index} className='align-middle'>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-light rounded me-3 d-flex align-items-center justify-content-center"
                               style={{ width: '40px', height: '40px' }}>
                            <i className="ph ph-trademark text-primary fs-5"></i>
                          </div>
                          <span className="fw-medium">{brand.brandName}</span>
                        </div>
                      </td>
                      <td>{brand.totalProducts}</td>
                      <td>{brand.totalQuantity}</td>
                      <td>{brand.unitsSold}</td>
                      <td>${brand.totalSales.toFixed(2)}</td>
                 
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
        <div className="row mt-32 border py-13 bg-white">
          <p className='order-footer text-center m-0'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default DashboardBrands;
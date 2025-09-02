import React, { useState, useEffect } from 'react';
import AddDaily from './AddDaily';
import axios from 'axios';

const DashboardDaily = () => {
  const [dashDaily, setdashDaily] = useState([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchdashDaily = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/daily-products`);
      setdashDaily(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching daily:', err);
      setError('Failed to load daily');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchdashDaily();
  }, []);

  const handleSaveDaily = () => {
    fetchdashDaily();
    setShowAddProduct(false);
  };

  const handleAddProductClick = () => setShowAddProduct(true);
  const handleBackToDashboard = () => setShowAddProduct(false);

  // Filter daily based on search term
  const filteredDaily = dashDaily.filter(daily => 
    daily.dailyName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (showAddProduct) {
    return (
      <div>
        <button onClick={handleBackToDashboard} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddDaily onSaveDaily={handleSaveDaily} />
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
          <h3>Daily Best Deals List</h3>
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
                      Add Daily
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
                  <th scope="col">Daily</th>
                  <th scope="col">Total Products</th>
                  <th scope="col">Total Quantity</th>
                  <th scope="col">Units Sold</th>
                  <th scope="col">Total Sales</th>
                  <th scope="col">Action</th>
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
                ) : filteredDaily.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-4">
                      No Daily beast deals found
                    </td>
                  </tr>
                ) : (
                  filteredDaily.map((daily, index) => (
                    <tr key={index} className='align-middle'>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-light rounded me-3 d-flex align-items-center justify-content-center"
                               style={{ width: '40px', height: '40px' }}>
                            <i className="ph ph-trademark text-primary fs-5"></i>
                          </div>
                          <span className="fw-medium">{daily.dailyName}</span>
                        </div>
                      </td>
                      <td>{daily.totalProducts}</td>
                      <td>{daily.totalQuantity}</td>
                      <td>{daily.unitsSold}</td>
                      <td>${daily.totalSales}</td>
                      <td>
                        <button className="btn btn-sm btn-danger">
                        Delete
                        </button>
                      </td>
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

export default DashboardDaily;
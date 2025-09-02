import React, { useState, useEffect } from 'react';
import './dashboard.css';
import axios from 'axios';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';
import { Stepper, Step, StepLabel } from '@mui/material';

const steps = ['Receiving order', 'Order processing', 'Being delivered', 'Delivered'];

const DashboardUser = () => {
  const [fullscreen, setFullscreen] = useState(true);
  const [show, setShow] = useState(false);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [trackingStatus, setTrackingStatus] = useState(0);
  const [trackingIdInput, setTrackingIdInput] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 50;

  // Calculate customer statistics
  const calculateCustomerStats = (email) => {
    const customerOrders = orders.filter(order => order.email === email);
    const totalPurchase = customerOrders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = customerOrders.length;
    
    return { totalPurchase, totalOrders };
  };

  // Calculate loyalty points
  const calculateLoyaltyPoints = (email) => {
    const totalPurchase = calculateCustomerStats(email).totalPurchase;
    const points = Math.floor(totalPurchase / 500) * 25;
    
    // Store in localStorage
    localStorage.setItem(`loyaltyPoints_${email}`, points.toString());
    
    return points;
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/checkout`);
        setOrders(response.data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Handle order deletion
  const handleDeleteOrder = async (orderId, e) => {
    e.stopPropagation();

    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await axios.delete(`${process.env.REACT_APP_API_BASE_URL}/api/checkout/${orderId}`);
        setOrders(orders.filter(order => order._id !== orderId));
        // Reset to first page if current page becomes empty
        if (filteredOrders.length % itemsPerPage === 1) {
          setCurrentPage(prev => Math.max(1, prev - 1));
        }
      } catch (error) {
        console.error('Error deleting order:', error);
       errorToast('Failed to delete order');
      }
    }
  };

  // Handle tracking status update
  const handleTrackingUpdate = async () => {
    try {
      const response = await axios.put(
        `${process.env.REACT_APP_API_BASE_URL}/api/checkout/${selectedOrder._id}/tracking`,
        { status: trackingStatus }
      );

      setOrders(orders.map(order =>
        order._id === selectedOrder._id
          ? { ...order, trackingStatus }
          : order
      ));

      setSelectedOrder({ ...selectedOrder, trackingStatus });
     blueToast('Tracking status updated successfully!');
    } catch (error) {
      console.error('Error updating tracking:', error);
      errorToast('Failed to update tracking status');
    }
  };

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setTrackingStatus(order.trackingStatus || 0);
    setShow(true);
  };

  // Enhanced search to include email
  const filteredOrders = orders.filter(order =>
    (order.phone?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (order.firstName?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (order.lastName?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (order.email?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentOrders = filteredOrders.slice(startIndex, startIndex + itemsPerPage);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Generate page numbers for pagination
  const renderPageNumbers = () => {
    const pageNumbers = [];
    const maxPageButtons = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxPageButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxPageButtons - 1);
    
    if (endPage - startPage + 1 < maxPageButtons) {
      startPage = Math.max(1, endPage - maxPageButtons + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(
        <button
          key={i}
          onClick={() => handlePageChange(i)}
          className={`pagination-btn ${currentPage === i ? 'active' : ''}`}
        >
          {i}
        </button>
      );
    }
    
    return pageNumbers;
  };

  if (loading) {
    return <div className="text-center py-5">Loading orders...</div>;
  }

  return (
    <div>
      <div className="container-fluid">
        <div className="row border bg-white mb-32 py-8">
          <div className='dash-circle rounded-pill col-2'></div>
          <div className='col'>
            <p className='faizan'>Faizan Ahmed</p>
            <p className='admin'>Admin</p>
          </div>
        </div>

        <p>Order List</p>

        <div className="row mx-auto bg-white">
          <div className="col-12 rounded-10 shadow-lg px-0 ">
            <form onSubmit={(e) => e.preventDefault()}>
              <div className='container my-13'>
                <div className="row">
                  <div className="col-4">
                    <div className='position-relative'>
                      <input
                        type='text'
                        className='form-control py-8 px-20'
                        placeholder='Search by name, email, or phone...'
                        value={searchTerm}
                        onChange={(e) => {
                          setSearchTerm(e.target.value);
                          setCurrentPage(1); // Reset to first page when searching
                        }}
                      />
                      <button
                        type='submit'
                        className='w-48 h-48 rounded-circle flex-center text-xl text-white position-absolute top-50 translate-middle-y inset-inline-end-0 me-8'
                      >
                        <i className='ph ph-magnifying-glass text-dark' />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </form>

            <table className="table table-striped table-borderless order-by-city-table-style"
              style={{ '--bs-table-striped-bg': 'rgba(35, 119, 252, 0.1)' }}
            >
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Email Address</th>
                  <th scope="col">Phone</th>
                  <th scope="col">Membership</th>
                  <th scope="col">Loyalty Points</th>
                  <th scope="col">Total Purchase</th>
                  <th scope="col">Total Orders</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody className='table-body px-8'>
                {currentOrders.length > 0 ? (
                  currentOrders.map((order) => (
                    <tr key={order._id} className='rounded'>
                      <td className='ps-8'> {order.firstName} {order.lastName}</td>
                      <td>{order.email}</td>
                      <td>{order.phone}</td>
                      <td>{order.membership ? "Yes" : "No"}</td>
                      <td>{calculateLoyaltyPoints(order.email)} points</td>
                      <td>{calculateCustomerStats(order.email).totalPurchase} AED</td>
                      <td>{calculateCustomerStats(order.email).totalOrders}</td>
                      <td className='pe-8'>
                        <Button
                          className="me-2 mb-2"
                          onClick={() => handleViewDetails(order)}
                        >
                          <i className='bi bi-pencil'></i>
                        </Button>
                        <Button
                          className="delete"
                          onClick={(e) => handleDeleteOrder(order._id, e)}
                        >
                          <i className='bi bi-trash'></i>
                        </Button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="text-center py-4">
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Pagination */}
            {filteredOrders.length > itemsPerPage && (
              <div className='d-flex justify-content-end align-items-center py-3 pe-4'>
                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  Previous
                </button>
                
                {renderPageNumbers()}
                
                <button
                  className="pagination-btn"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
                
                <span className="ms-3">
                  Page {currentPage} of {totalPages}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Order Details Modal */}
        {selectedOrder && (
          <Modal
            size="xl"
            show={show}
            onHide={() => setShow(false)}
          >
            <Modal.Header closeButton>
              <Modal.Title>
                <div className="row bg-white py-8">
                  <div className='dash-circle rounded-pill col-2'></div>
                  <div className='col'>
                    <p className='faizan'>Faizan Ahmed</p>
                    <p className='admin'>Admin</p>
                  </div>
                </div>
              </Modal.Title>
            </Modal.Header>
            <Modal.Body style={{ background: '#F2F7FB' }}>
              <div>
                <div className="container-fluid  mt-32">
                  <div className="row ">
                    <div className="col-12 border bg-white rounded-10 pt-32 ">
                      {selectedOrder.cart && selectedOrder.cart.length > 0 ? (
                        selectedOrder.cart.map((item, index) => (
                          <div key={index} className="row px-16">
                            <p className='Inter-700 fs-18 color-bl'>Shipping Details</p>
                            <div className="col-6  mt-8">
                              <p className='Inter-700 fs-16 color-bl'>Address</p>
                              <p >{selectedOrder.address}</p>
                            </div>

                            <div className="col-6 mt-8 ">
                              <p className='Inter-700 color-bl'>House or Department</p>
                              <p >{selectedOrder.apartment}</p>
                            </div>

                            <div className="col-6 mt-8 ">
                              <p className='Inter-700 color-bl mb-0'>Country</p>
                              <p >{selectedOrder.country}</p>
                            </div>
                            <div className="col-6 mt-8">
                              <p className='Inter-700 color-bl'>City</p>
                              <p >{selectedOrder.city}</p>
                            </div>
                            <div className="col-6 ">
                              <p className='Inter-700 color-bl mt-8'>Street</p>
                              <p >{selectedOrder.streetAddress}</p>
                            </div>
                            <div className="col-6 ">
                              <p className='Inter-700 color-bl mt-8'>Membership</p>
                              <p>
                                {selectedOrder.membership ? (
                                  <>
                                    Started at {new Date(selectedOrder.createdAt).toLocaleDateString()}
                                    -Expire on {new Date(new Date(selectedOrder.createdAt).setFullYear(new Date(selectedOrder.createdAt).getFullYear() + 1)).toLocaleDateString()}
                                  </>
                                ) : (
                                  "NO"
                                )}
                              </p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="row py-3 text-center">
                          <p>No items in cart</p>
                        </div>
                      )}

                      <div className="row mt-32 border py-13 bg-white">
                        <p className='order-footer text-center'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Modal.Body>
          </Modal>
        )}

        <div className="row mt-32 border py-13 bg-white">
          <p className='order-footer text-center'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardUser;
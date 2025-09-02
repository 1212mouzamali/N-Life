




import React, { useState, useEffect } from 'react';
import './dashboard.css';
import axios from 'axios';
import Modal from 'react-bootstrap/Modal';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';
import { Stepper, Step, StepLabel } from '@mui/material';
const steps = ['Receiving order', 'Order processing', 'Being delivered', 'Delivered'];

const DashOrder = () => {
  const [fullscreen, setFullscreen] = useState(true);
  const [show, setShow] = useState(false);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [trackingStatus, setTrackingStatus] = useState(0);
  const [trackingIdInput, setTrackingIdInput] = useState('');
  console.log("Selected Order:", selectedOrder);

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
    e.stopPropagation(); // Prevent triggering row click events

    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await axios.delete(`${process.env.REACT_APP_API_BASE_URL}/api/checkout/${orderId}`);
        setOrders(orders.filter(order => order._id !== orderId));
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

      // Update local state
      setOrders(orders.map(order =>
        order._id === selectedOrder._id
          ? { ...order, trackingStatus }
          : order
      ));

      setSelectedOrder({ ...selectedOrder, trackingStatus });
     blueToast('Tracking status updated successfully!');
    } catch (error) {
      console.error('Error updating tracking:', error);
      blueToast('Failed to update tracking status');
    }
  };



  // Fix: Separate handlers for view and delete
  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setTrackingStatus(order.trackingStatus || 0);
    setShow(true);
  };

  const filteredOrders = orders.filter(order =>
    (order.phone?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (order.firstName?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
    (order.lastName?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );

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

        <p className='fs-24 color-bl Popins-smbd my-18'>Order List</p>
        <div className="row mx-auto bg-white rounded">
          <div className="col-12 rounded-10  px-0 ">
            <form>
              <div className='container my-13'>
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
                </div>
              </div>
            </form>

            <table className="table table-striped table-borderless order-by-city-table-style"
              style={{ '--bs-table-striped-bg': 'rgba(35, 119, 252, 0.1)' }}
            >
              <thead>
                <tr>
                  <th scope="col">Order ID</th>
                  <th scope="col">Customer</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Items</th>
                  <th scope="col">Location</th>
                  <th scope="col">Status</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody className='table-body px-8'>
                {filteredOrders.length > 0 ? (
                  filteredOrders.map((order) => (
                    <tr key={order._id} className='rounded'>
                      <td className='ps-8'>#{order.phone?.slice(-8)}</td>
                      <td>
                        {order.firstName} {order.lastName}
                      </td>
                      <td>AED {order.total?.toFixed(2)}</td>
                      <td>{order.cart?.reduce((sum, item) => sum + item.quantity, 0)}</td>
                      <td>
                        {order.country}, {order.city}
                      </td>
                      <td>
                        {steps[order.trackingStatus || 0]}
                      </td>
                      <td className='pe-8'>
                        <button
                          className="me-2 mb-2 view"
                          onClick={() => handleViewDetails(order)} // Fixed: Use view handler
                        >
                          View Details
                        </button>
                        <button
                         
                          className="me-2 mb-2 delete"
                          onClick={(e) => handleDeleteOrder(order._id, e)} // Fixed: Use delete handler
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Order Details Modal */}
        {selectedOrder && (
          <Modal show={show} fullscreen={fullscreen} onHide={() => setShow(false)}>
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
                <div className="container-fluid w-fluid mt-32">
                  <div className="row justify-content-center mt-20 mx-auto custom-column-gap">
                    <div className="col-9 border bg-white rounded-10 py-32 custom-col-9">
                      {selectedOrder.cart && selectedOrder.cart.length > 0 ? (
                        selectedOrder.cart.map((item, index) => (
                          <div key={index} className="row d-flex justify-content-between align-items-center py-3">
                            <div className='d-flex align-items-center col-3 w-50'>
                              <span className="me-3">
                                <img
                                  src={item.image || "assets/images/logo/blog-logo.jpg"}
                                  className='rounded'
                                  style={{ width: "50px",  objectFit: "cover" }}
                                  alt={item.name}
                                />
                              </span>
                              <span className='me-5'>
                                <p className='Inter-400 fs-14 '>Product Name</p>
                                <p className='Inter-700 fs-16 color-bl mb-0'>{item.name}</p>
                              </span>
                            </div>

                            <div className="col-2 text-center">
                              <p >Flavor</p>
                              <p className='mb-0  color-bl fw-bold'>{item.flavor || 'Standard'}</p>
                            </div>

                         

                            <div className="col-2 text-center">
                              <p className='mb-0 '>Quantity</p>
                              <p className='color-bl fw-bold'>{item.quantity}</p>
                            </div>

                            <div className="col-2 text-center">
                              <p className='mb-0 '>Price</p>
                              <p className='color-bl fw-bold'>AED {item.price?.toFixed(2)}</p>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="row py-3 text-center">
                          <p>No items in cart</p>
                        </div>
                      )}
                    </div>
                    <div className="col-3 rounded-10 custom-col-3">
                      <div className="row">
                        <div className="col-10 border rounded-10 bg-white">
                          <p className='Inter-700 fs-14 color-bl'>Summary</p>
                          <div className="row">
                            <div className="col-6">
                              <p>Order ID</p>
                            </div>
                            <div className="col-6">
                              <p>#{selectedOrder.phone?.slice(-8)}</p>
                            </div>
                            <div className="col-6">
                              <p>Date</p>
                            </div>
                            <div className="col-6">
                              <p>{new Date(selectedOrder.createdAt).toLocaleDateString()}</p>
                            </div>
                            <div className="col-6">
                              <p>Total</p>
                            </div>
                            <div className="col-6">
                              <p>AED {selectedOrder.total?.toFixed(2)}</p>
                            </div>
                          </div>
                        </div>
                        <div className="col-10 border rounded-10 my-8 bg-white">
                          <p className='Inter-700 fs-14 color-bl'>Customer Details</p>
                          <div className="row">
                            <div className="col-6">
                              <p>Name</p>
                            </div>
                            <div className="col-6">
                              <p>{selectedOrder.firstName} {selectedOrder.lastName}</p>
                            </div>
                            <div className="col-6">
                              <p>Number</p>
                            </div>
                            <div className="col-6">
                              <p>{selectedOrder.phone}</p>
                            </div>
                            <div className="col-6">
                              <p>Email</p>
                            </div>
                            <div className="col-6">
                              <p>{selectedOrder.email}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-6 border bg-white rounded-10 py-32 ">
                      <div className="row">
                        <div className="col-11 d-flex mx-auto">
                          <div className="row">
                            <div className="col-6">
                              <p className='Inter-700 fs-14 color-bl'>Cart Totals</p>
                            </div>
                            <div className="col-6">
                              <p className='Inter-700 fs-14 color-bl'>Price</p>
                            </div>
                            <div className="col-6">
                              <p className='Inter-400 fs-14'>Subtotal:</p>
                            </div>
                            <div className="col-6">
                              <p>AED {selectedOrder.subtotal?.toFixed(2)}</p>
                            </div>
                            <div className="col-6">
                              <p className='Inter-400 fs-14'>Shipping:</p>
                            </div>
                            <div className="col-6">
                              <p>AED {selectedOrder.tax?.toFixed(2)}</p>
                            </div>
                            <div className="col-6">
                              <p className='Inter-400 fs-14'>VAT</p>
                            </div>
                            <div className="col-6">
                              <p>Included</p>
                            </div>
                            <div className="col-6">
                              <p className='Inter-700 fs-14 color-bl'>Total price:</p>
                            </div>
                            <div className="col-6">
                              <p className='Inter-700 fs-14 color-bl'>AED {selectedOrder.total?.toFixed(2)}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-6 ">
                      <div className="row">
                        <div className="col-10 border rounded-10 bg-white">
                          <p className='Inter-700 fs-14 color-bl'>Shipping Address</p>
                          <div className="row">
                            <div className="col-6">
                              <p>Address:</p>
                            </div>
                            <div className="col-6">
                              <p>{selectedOrder.address}</p>
                            </div>
                            <div className="col-6">
                              <p>Street:</p>
                            </div>
                            <div className="col-6">
                              <p>{selectedOrder.streetAddress}</p>
                            </div>
                            <div className="col-6">
                              <p>City:</p>
                            </div>
                            <div className="col-6">
                              <p>{selectedOrder.city}</p>
                            </div>
                            <div className="col-6">
                              <p>Country:</p>
                            </div>
                            <div className="col-6">
                              <p>{selectedOrder.country}</p>
                            </div>
                          </div>
                        </div>
                        <div className="col-10 border my-8 bg-white py-8 rounded">
                          <p className='Inter-700 fs-18 color-bl'>Tracking</p>

                          <select
                            className="form-select"
                            value={trackingStatus}
                            onChange={(e) => setTrackingStatus(parseInt(e.target.value))}
                          >
                            <option value={0}>Receiving Order</option>
                            <option value={1}>Order Processing</option>
                            <option value={2}>Being Delivered</option>
                            <option value={3}>Delivered</option>
                          </select>
                          <button
                            className='btn btn-primary w-100 mt-8'
                            onClick={handleTrackingUpdate}
                          >
                            Send
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="container-fluid mt-32">
                  <div className="row">
                    <div className="col-12 mx-auto bg-white rounded border py-32 px-32 product-col">
                      <div className="row">
                        <div className="col-11">
                          <p className='amount'>Tracking Details</p>
                          <p>Your items is on the way. Tracking information will be available within 24 hours.</p>
                          <Stepper activeStep={trackingStatus} alternativeLabel>
                            {steps.map((label, index) => (
                              <Step key={label} completed={index < trackingStatus}>
                                <StepLabel>{label}</StepLabel>
                              </Step>
                            ))}
                          </Stepper>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="row mt-32 border py-13 bg-white">
                    <p className='order-footer text-center'>Copyright © 2025 NutritionSouq.com. All rights reserved.</p>
                  </div>
                </div>
              </div>
            </Modal.Body>
          </Modal>
        )}

        <div className="row mt-32 border py-13 bg-white">
          <p className='order-footer text-center'>Copyright © 2025 NutritionSouq.com. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default DashOrder;
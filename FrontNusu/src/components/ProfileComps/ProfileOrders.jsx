import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ci from '../../Popins/newsletter-img.png';

const ProfileOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Get current user data from localStorage
    const userData = JSON.parse(localStorage.getItem('user'));
    setCurrentUser(userData);
  }, []);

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

  useEffect(() => {
    if (currentUser && orders.length > 0) {
      // Filter orders based on email or phone number
      const userOrders = orders.filter(order =>
        order.email === currentUser.email || order.phone === currentUser.phone
      );
      setFilteredOrders(userOrders);
    }
  }, [currentUser, orders]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const getStatusText = (status) => {
    switch (status) {
      case 0: return 'Order Placed';
      case 1: return 'Processing';
      case 2: return 'Shipped';
      case 3: return 'Delivered';
      default: return 'Unknown';
    }
  };

  if (loading) {
    return <div className="text-center py-5">Loading orders...</div>;
  }

  return (
    <>
      <div className='container-fluid border rounded p-10'>
        {filteredOrders.length === 0 ? (
          <div className="text-center py-5">
            <h4>No orders found</h4>
            <p>You haven't placed any orders yet.</p>
          </div>
        ) : (
          <table className="table">
            <thead>
              <tr>
                <th scope="col" className='fs-18 Popins-smbd'>Product Details</th>
                <th scope="col" className='fs-18 Popins-smbd'>Date</th>
                <th scope="col" className='fs-18 Popins-smbd'>Status</th>
                <th scope="col" className='fs-18 Popins-smbd'>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => (
                order.cart.map((product, index) => (
                  <tr key={`${order._id}-${index}`}>
                    <th scope="row ">
                      <div className="row my-8" style={{ width: "450px" }}>
                        <div className="col-lg-4 border rounded p-2">
                          <img
                            src={product.image || ci}
                            alt={product.name}
                            style={{ width: '100%', height: 'auto' }}
                          />
                        </div>
                        <div className="col-lg-8">
                          <div className='fs-20 Popins-smbd text-start'>
                            {product.name}
                          </div>
                          <div className='d-flex align-items-center my-8'>
                            <p className='fs-14 mb-0'>Brand: </p>
                            <p className='fs-14 color-blue mx-1 mb-0'>{product.brand}</p>
                            <p className='fs-14 mb-0 mx-1'>|</p>
                            <p className='fs-14 mb-0'> <i className="ph-fill text-warning-600 ph-star  fs-18" /> {product.rating}</p>
                            <p className='fs-14 mb-0 ms-1 text-gray-600'>({product.reviews})</p>
                          </div>
                          <div className='mt-8'>
                            <span className="border rounded-1 py-1 w-49  text-center fs-14 bg-gray color-bl  me-1">
                              {product.size} <i className="bi bi-chevron-down ms-1 fs-14"></i>
                            </span>
                            <span className="border rounded-1 py-1  text-center fs-14 bg-gray color-bl w-49">
                              {product.flavor} <i className="bi bi-chevron-down ms-1 fs-14"></i>
                            </span>
                          </div>
                        </div>
                      </div>
                    </th>
                    <td >
                      <div className='row d-none d-lg-block'>
                        
                          {formatDate(order.createdAt)}
                      </div>                

                    </td>
                  
                    <td>
                      <p className='border rounded px-3 py-1 d-inline-block'>
                        {getStatusText(order.trackingStatus)}
                      </p>
                    </td>
                    <td>
                      <button className='bg-color-blue rounded px-10 py-5 text-white Popins-md'>
                        View Details
                      </button>
                    </td>
                  </tr>
                ))
              ))}
            </tbody>
          </table>
        )}
      </div>

    </>
  );
};

export default ProfileOrders;
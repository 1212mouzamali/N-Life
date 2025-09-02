import React, { useState } from 'react';
import { Stepper, Step, StepLabel } from '@mui/material';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { blueToast, errorToast } from './Toastify';

const steps = ['Receiving orders', 'Order processing', 'Being delivered', 'Delivered'];

const TrackOrderCompo = () => {
  const [trackingId, setTrackingId] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [order, setOrder] = useState(null);

  const handleTrackOrder = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
       `${process.env.REACT_APP_API_BASE_URL}/api/checkout/${trackingId}`
      );
      setOrder(response.data);
      setActiveStep(response.data.trackingStatus || 0);
    } catch (error) {
      console.error('Error fetching order:', error);
      errorToast('Order not found!');
    }
  };

  return (
    <div>
      <div className="container-fluid w-fluid border my-16 rounded py-16">
        <ToastContainer/>
        <div className="row">
          <div className="col-lg-3 order-2 order-lg-0">
            <form onSubmit={handleTrackOrder}>
              <div className="form-group">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Enter order ID"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                />
              </div>
              <button type="submit" className="btn bg-color-blue w-100 mt-16">
                Track your shipment
              </button>
            </form>
          </div>
          <div className="col-lg-9">
            <p className='text-center color-bl fs-20 Popins-600 mt-13'>Tracking Details</p>
            {order ? (
              <>
                <p className='text-center'>Your items is on the way. Tracking information will be available within 24 hours.</p>
                <Stepper activeStep={activeStep} alternativeLabel className='mt-13'>
                  {steps.map((label) => (
                    <Step key={label}>
                      <StepLabel>{label}</StepLabel>
                    </Step>
                  ))}
                </Stepper>
                <div className="mt-3 text-center">
                  <p><strong>Order ID:</strong> {order._id}</p>
                  <p><strong>Status:</strong> {steps[activeStep]}</p>
                </div>
              </>
            ) : (
              <p className='text-center'>Enter an order ID to track your shipment</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackOrderCompo;
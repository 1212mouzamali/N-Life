// src/components/Toastify/Toastify.js
import React from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Toastify.css'; // Custom styles

const Toastify = () => (
  <ToastContainer
    position="top-right"
    autoClose={4000}
    hideProgressBar={false}
    newestOnTop={false}
    closeOnClick={true}
    rtl={false}
    pauseOnFocusLoss
    draggable
    pauseOnHover
  />
);

// Blue success toast
export const blueToast = (message) => {
  toast.success(message, {
    className: 'blue-toast',
    icon: ({ theme, type }) => <i className="ph ph-check-circle" />,
    progressStyle: { background: 'rgba(255, 255, 255, 0.7)' }
  });
};

// Error toast
export const errorToast = (message) => {
  toast.error(message, {
    className: 'red-toast',
    icon: ({ theme, type }) => <i className="ph ph-warning-circle" />,
    progressStyle: { background: 'rgba(255, 255, 255, 0.5)' }
  });
};



export default Toastify;
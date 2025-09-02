





// src/helper/QuantityControl.js
import React, { useState } from 'react';


const QuantityControl = ({ initialQuantity, onQuantityChange }) => {
  const [quantity, setQuantity] = useState(initialQuantity);

  const handleIncrement = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    onQuantityChange(newQuantity);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      onQuantityChange(newQuantity);
    }
  };

  return (
    <div className="quantity-control d-flex align-items-center">
    
      <button
        className="b border border-gray-200  px-16 py-3"
        onClick={handleDecrement}
      >
        <span className='text-dark '>-</span> 
      </button>
      
      <button
        className=" border border-gray-200 px-16 py-3"
        onClick={handleIncrement}
      >
        <span className='text-dark'>+</span> 
      </button>
      <span className="border   border-gray-200 px-48 rounded-end py-3 ">
        {quantity}
      </span>
    </div>
  );
};

export default QuantityControl;
import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import './profile.css';

const ProfileDashboard = () => {
  const [points, setPoints] = useState(25);
  const [availablePoints, setAvailablePoints] = useState(0);
  const [userEmail, setUserEmail] = useState('');
  const [redemptions, setRedemptions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Get user data from localStorage
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData && userData.email) {
      setUserEmail(userData.email);
      
      // Get loyalty points from localStorage
      const loyaltyPointsKey = `loyaltyPoints_${userData.email}`;
  
      const storedPoints = parseInt(localStorage.getItem(loyaltyPointsKey) || 0);
      console.log("these are stored ", storedPoints)
      setAvailablePoints(storedPoints);
      
      // Fetch redemption history
      fetchRedemptions(userData.email);
    } else {
      setIsLoading(false);
    }
  }, []);

  const fetchRedemptions = async (email) => {
    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/redemptions?email=${encodeURIComponent(email)}`);
      const data = await response.json();
      setRedemptions(data);
    } catch (error) {
      console.error('Error fetching redemptions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIncrement = () => {
    if (points + 25 <= availablePoints) {
      setPoints(points + 25);
    }
  };

  const handleDecrement = () => {
    if (points - 25 >= 25) {
      setPoints(points - 25);
    }
  };

  const handleRedeem = async () => {
    if (!userEmail) return;
    
    try {
      // Generate random voucher code
      const voucherCode = Math.random().toString(36).substring(2, 10).toUpperCase() + 
                         Math.random().toString(36).substring(2, 6).toUpperCase();
      
      // Calculate amount based on points
      const amount = points === 50 ? 5 : points === 100 ? 20 : points / 5;
      
      const redemptionData = {
        email: userEmail,
        points: points,
        amount: amount,
        voucherCode: voucherCode,
        redemptionDate: new Date().toISOString()
      };
      
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/redemptions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(redemptionData),
      });
      
      if (response.ok) {
        // Update available points in localStorage
        const newAvailablePoints = availablePoints - points;
        const loyaltyPointsKey = `loyaltyPoints_${userEmail}`;
        localStorage.setItem(loyaltyPointsKey, newAvailablePoints.toString());
        setAvailablePoints(newAvailablePoints);
        
        // Reset points to default
        setPoints(25);
        
        // Refresh redemptions list
        fetchRedemptions(userEmail);
      }
    } catch (error) {
      console.error('Error redeeming points:', error);
    }
  };

  // Check if buttons should be disabled
  const isUserValid = userEmail && availablePoints > 0;
  const canIncrement = isUserValid && (points + 25 <= availablePoints);
  const canDecrement = isUserValid && (points - 25 >= 25);
  const canRedeem = isUserValid && points <= availablePoints;

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <style>
        {`     
          .custom-table thead th,
          .custom-table tbody td,
          .custom-table tbody th {
            border-bottom: 1px solid #dee2e6;
          }
        `}
      </style>
      <div className="container">
        <div className="row">
          <div className="col-lg-7 rounded-10 p-16 bg-color-blue">
            <div className="row">
              <div className="col-6 ">
                <p className='colory Popins-600 fs-20'>Nutrition Points</p>
                <p className='fs-36 Popins-600 text-white '>
                  {availablePoints} <span className='fs-16 ls-pts'>Pts</span>
                </p>
              </div>
              <div className="col-6">
                <Link to="/">
                  <img src="assets/images/logo/logo.png" alt="" />
                </Link>
              </div>
            </div>
            <p className='fs-20 text-white Popins-500'>Earn more points and Enjoy exclusive benefits</p>
            <div className='bg-colorlightblue rounded d-flex justify-content-around py-5 mt-30'>
              <button 
                onClick={handleDecrement} 
                disabled={!canDecrement}
              >
                <i className={`bi bi-dash-circle ${canDecrement ? 'text-white' : 'text-muted'} fs-32`}></i>
              </button >
              <span className='Popins-600 fs-32 text-white'>{points}</span>
              <button 
                onClick={handleIncrement} 
                disabled={!canIncrement}
              >
                <i className={`bi bi-plus-circle ${canIncrement ? 'text-white' : 'text-muted'} fs-32`}></i>
              </button>
              <button 
                className='bg-colory rounded fs-20 color-bl Popins-600 px-8'
                onClick={handleRedeem}
                disabled={!canRedeem}
              >
                Redeem Points
              </button>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-12 border rounded-10 mt-30">
            <table className="table custom-table">
              <thead>
                <tr>
                  <th scope="col">Voucher code</th>
                  <th scope="col">Points</th>
                  <th scope="col">Amount</th>
                  <th scope="col">Redemption</th>
                </tr>
              </thead>
              <tbody>
                {redemptions.map((redemption, index) => (
                  <tr key={index}>
                    <th scope="row">{redemption.voucherCode}</th>
                    <td>{redemption.points}</td>
                    <td>AED {redemption.amount}</td>
                    <td>{new Date(redemption.redemptionDate).toLocaleDateString()}</td>
                  </tr>
                ))}
                {redemptions.length === 0 && (
                  <tr>
                    <td colSpan="4" className="text-center">No redemptions found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileDashboard
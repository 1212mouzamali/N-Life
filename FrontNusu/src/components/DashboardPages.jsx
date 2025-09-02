import React from 'react';
import AddMega from './AddMega';
import AddHome from './AddHome';
import AddCombo from './AddCombo';
import AddSupp from './AddSupp';
import AddBody from './AddBody';
import AddHub from './AddHub';
import AddContact from './AddContact';
import AddAq from './AddAq';
import AddAqt from './AddAqt';
import AddDeal from './AddDeal';
import CatalogUpload from './CatalogUpload';

import Addlogin from './Addlogin';
import './HeaderOne.css';
import './dashboard.css';
import { useState } from 'react';
const DashboardPages = () => {
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [showMegaDisc, setShowMegaDisc] = useState(false);
  const [showCombo, setShowCombo] = useState(false);
  const [showSupple, setShowSupple] = useState(false);
  const [showBody, setShowBody] = useState(false);
  const [showHub, setShowHub] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showAq, setShowAq] = useState(false);
  const [showAqt, setShowAqt] = useState(false);
  const [showDeal, setShowDeal] = useState(false);
  const [showloginUpload, setShowloginUpload] = useState(false);
  const [showCatalogUpload, setShowCatalogUpload] = useState(false);




  const handleAddProductClick = () => {
    setShowAddProduct(true);
  };
  const handleBackToDashboard = () => {
    setShowAddProduct(false);
  };
  if (showAddProduct) {
    return (
      <div>
        <button onClick={handleBackToDashboard} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddHome />
      </div>
    );
  }



  const handleMega = () => {
    setShowMegaDisc(true);
  };
  const handleBackToMega = () => {
    setShowMegaDisc(false);
  };
  if (showMegaDisc) {
    return (
      <div>
        <button onClick={handleBackToMega} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddMega />
      </div>
    );
  }


  const handleCombo = () => {
    setShowCombo(true);
  };
  const handleBackToCombo = () => {
    setShowCombo(false);
  };
  if (showCombo) {
    return (
      <div>
        <button onClick={handleBackToCombo} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddCombo />
      </div>
    );
  }


  const handleSupple = () => {
    setShowSupple(true);
  };
  const handleBackToSupple = () => {
    setShowSupple(false);
  };
  if (showSupple) {
    return (
      <div>
        <button onClick={handleBackToSupple} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddSupp />
      </div>
    );
  }

  const handleContact = () => {
    setShowContact(true);
  };
  const handleBackToContact = () => {
    setShowContact(false);
  };
  if (showContact) {
    return (
      <div>
        <button onClick={handleBackToContact} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddContact />
      </div>
    );
  }


  const handleHub = () => {
    setShowHub(true);
  };
  const handleBackToHub = () => {
    setShowHub(false);
  };
  if (showHub) {
    return (
      <div>
        <button onClick={handleBackToHub} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddHub />
      </div>
    );
  }






  const handleBody = () => {
    setShowBody(true);
  };
  const handleBackToBody = () => {
    setShowBody(false);
  };
  if (showBody) {
    return (
      <div>
        <button onClick={handleBackToBody} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddBody />
      </div>
    );
  }













  const handleAq = () => {
    setShowAq(true);
  };
  const handleBackToAq = () => {
    setShowAq(false);
  };
  if (showAq) {
    return (
      <div>
        <button onClick={handleBackToAq} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddAq />
      </div>
    );
  }


  const handleAqt = () => {
    setShowAqt(true);
  };
  const handleBackToAqt = () => {
    setShowAqt(false);
  };
  if (showAqt) {
    return (
      <div>
        <button onClick={handleBackToAqt} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddAqt />
      </div>
    );
  }





  const handleDeal = () => {
    setShowDeal(true);
  };
  const handleBackToDeal = () => {
    setShowDeal(false);
  };
  if (showDeal) {
    return (
      <div>
        <button onClick={handleBackToDeal} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <AddDeal />
      </div>
    );
  }
  
  const handleloginUpload = () => {
    setShowloginUpload(true);
  };
  const handleBackTologinUpload = () => {
    setShowloginUpload(false);
  };
  if (showloginUpload) {
    return (
      <div>
        <button onClick={handleBackTologinUpload} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <Addlogin/>
      </div>
    );
  }



  const handleCatalogUpload = () => {
    setShowCatalogUpload(true);
  };
  const handleBackToCatalogUpload = () => {
    setShowCatalogUpload(false);
  };
  if (showCatalogUpload) {
    return (
      <div>
        <button onClick={handleBackToCatalogUpload} className="btn btn-primary mb-3">
          Back to Dashboard
        </button>
        <CatalogUpload/>
      </div>
    );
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
        <div className="row ">
          <div className="col-11 rounded shadow-lg mx-auto">
            <h3>List Page</h3>
            <table
              className="table table-striped table-borderless order-by-city-table-style"
              style={{
                '--bs-table-striped-bg': 'rgba(35, 119, 252, 0.1)'
              }}
            >
              <thead>
                <tr>
                  <th scope="col">Pages</th>
                  <th scope="col">Total Visitors</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody className='table-body'>
                <tr className='rounded'>
                  <td>Home Page</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleAddProductClick}>View Details</button>
                  </td>
                </tr>
                <tr className='rounded'>
                  <td>Mega discount</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleMega}>View Details</button>
                  </td>
                </tr>
                <tr className='rounded'>
                  <td>Combo discount</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleCombo}>View Details</button>
                  </td>
                </tr>
                <tr className='rounded'>
                  <td>Nutrition & supplement</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleSupple}>View Details</button>
                  </td>
                </tr>
                <tr className='rounded'>
                  <td>Body care</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleBody}>View Details</button>
                  </td>
                </tr>
                <tr className='rounded'>
                  <td>Wellness hub</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleHub}>View Details</button>
                  </td>
                </tr>
                <tr className='rounded'>
                  <td>Contact us</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleContact}>View Details</button>
                  </td>
                </tr> <tr className='rounded'>
                  <td>Ask a question</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleAq}>View Details</button>
                  </td>
                </tr>
                <tr className='rounded'>
                  <td>Ask a question - on topic</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleAqt}>View Details</button>
                  </td>

                </tr>
                <tr className='rounded'>
                  <td>Deal of the week</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleDeal}>View Details</button>
                  </td>

                </tr>
                <tr className='rounded'>
                  <td>Login</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleloginUpload}>View Details</button>
                  </td>
                </tr>

                 <tr className='rounded'>
                  <td>Catalog</td>
                  <td>1000</td>
                  <td>
                    <button onClick={handleCatalogUpload}>View Details</button>
                  </td>
                </tr>

              </tbody>
            </table>
          </div>
        </div>
        <div className="row mt-32 border py-13 bg-white">
          <p className='order-footer text-center'>Copyright © 2025 NutritionLife.com. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default DashboardPages;
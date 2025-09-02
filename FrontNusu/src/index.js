
import React from 'react';
import ReactDOM from 'react-dom/client';
import { CartProvider } from './context/CartContext';
import { CurrencyProvider } from './context/CurrencyContext';
import "bootstrap/dist/js/bootstrap.bundle.min";
import { createRoot } from 'react-dom/client';
import { Auth0Provider } from '@auth0/auth0-react';
import 'select2/dist/js/select2.min.js';
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import "./index.scss";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <CartProvider>
      <CurrencyProvider>
        <Auth0Provider
          domain="dev-bsx5pod0p2ah7ubw.us.auth0.com"
          clientId="KVjw3GTkbldTMvKF05jTkDQ6K9dyusWH"
          authorizationParams={{
            redirect_uri: window.location.origin
          }}
        >
          <App />
        </Auth0Provider>
      </CurrencyProvider>
    </CartProvider>

  </React.StrictMode>
);

reportWebVitals();
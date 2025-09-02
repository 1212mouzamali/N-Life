import React from 'react';
import Preloader from "../helper/Preloader";
import ColorInit from "../helper/ColorInit";
import BottomFooter from "../components/BottomFooter";
import ShippingOne from "../components/ShippingOne";
import ScrollToTop from "react-scroll-to-top";
import HeaderOne from "../components/HeaderOne";
import FooterOne from "../components/FooterOne";
import ShopBrandCompo from '../components/ShopBrandCompo';
import NewsletterOne from '../components/NewsletterOne';
import DealWeakCompo from '../components/DealWeakCompo';
import OrganicOne from '../components/OrganicOne';
import RecommendedOne from '../components/RecommendedOne';
import MblFooter from '../components/MblFooter';

const DealWeak = () => {
  return (
    <div>
      {/* ColorInit */}
      <ColorInit color={true} />

      {/* ScrollToTop */}
      <ScrollToTop smooth color="#0095F6" />

      {/* Preloader */}
      <Preloader />

      {/* HeaderTwo */}
      <HeaderOne category={true} />
      <DealWeakCompo />
      <OrganicOne />
      <NewsletterOne />
      {/* ShippingOne */}
      <RecommendedOne />
      <ShippingOne />



      {/* FooterTwo */}
      <FooterOne />

      {/* BottomFooter */}
      <BottomFooter />
      <MblFooter/>

    </div>
  )
}

export default DealWeak;
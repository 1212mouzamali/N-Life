import React from 'react';
import Preloader from "../helper/Preloader";
import HeaderOne from "../components/HeaderOne";
import RecommendedOne from "../components/RecommendedOne";
import NewsletterOne from "../components/NewsletterOne";
import FooterOne from "../components/FooterOne";
import BottomFooter from "../components/BottomFooter";
import ScrollToTop from "react-scroll-to-top";
import ColorInit from "../helper/ColorInit";

import ShippingOne from '../components/ShippingOne';
import ComboOffer from "../components/ComboOffer";
import FeaturedProducts from "../components/FeaturedProducts";
import UniProdShowCompo from '../components/UniProdShowCompo';
import MblFooter from '../components/MblFooter';

const UniProdShow = () => {
  return (
       <div>
      {/* Preloader */}
      <Preloader />

      {/* ScrollToTop */}
      <ScrollToTop smooth color="#0095F6" />

      {/* ColorInit */}
      <ColorInit color={false} />

      {/* HeaderOne */}
      <HeaderOne />
      {/* FeatureOne */}
     <UniProdShowCompo/>
      {/* AskqCompo */}
      <FeaturedProducts/>
      <ComboOffer />


      {/* NewsletterOne */}
      <NewsletterOne />
      {/* RecommendedOne */}
      <RecommendedOne />
      <ShippingOne />

      {/* FooterOne */}
      <FooterOne />

      {/* BottomFooter */}
      <BottomFooter />
      <MblFooter/>
    </div>
  )
}

export default UniProdShow;
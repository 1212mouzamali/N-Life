import React from 'react';
import Preloader from "../helper/Preloader";

import RecommendedOne from "../components/RecommendedOne";
import NewsletterOne from "../components/NewsletterOne";
import FooterOne from "../components/FooterOne";
import BottomFooter from "../components/BottomFooter";
import ScrollToTop from "react-scroll-to-top";
import ColorInit from "../helper/ColorInit";
import WellHubCompo from '../components/WellHubCompo';
import ShippingOne from '../components/ShippingOne';
import AqTopicCompo from '../components/AqTopicCompo';
import MblFooter from '../components/MblFooter';
import HeaderOne from '../components/HeaderOne';

const AqTopicPage = () => {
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

      {/* AskqCompo */}
      <AqTopicCompo />


      {/* NewsletterOne */}
      <NewsletterOne />
      {/* RecommendedOne */}
      <RecommendedOne />
      <ShippingOne />

      {/* FooterOne */}
      <FooterOne />

      {/* BottomFooter */}
      <BottomFooter />
      <MblFooter />
    </div>
  )
}

export default AqTopicPage;
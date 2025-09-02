import React from 'react';
import Preloader from "../helper/Preloader";
import ColorInit from "../helper/ColorInit";
import BottomFooter from "../components/BottomFooter";
import ShippingOne from "../components/ShippingOne";
import ScrollToTop from "react-scroll-to-top";
import HeaderOne from "../components/HeaderOne";
import FooterOne from "../components/FooterOne";
import CategoryCompo from '../components/CategoryCompo';
import NewsletterOne from '../components/NewsletterOne';
import RecommendedOne from '../components/RecommendedOne';
import MblFooter from '../components/MblFooter';
const ShopCategoryPage = () => {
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
            <CategoryCompo />
            <NewsletterOne/>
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

export default ShopCategoryPage;
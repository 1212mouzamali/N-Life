import React from 'react';
import Preloader from "../helper/Preloader";
import ColorInit from "../helper/ColorInit";
import BottomFooter from "../components/BottomFooter";
import ShippingOne from "../components/ShippingOne";
import ScrollToTop from "react-scroll-to-top";
import HeaderOne from "../components/HeaderOne";
import FooterOne from "../components/FooterOne";
import NewsletterOne from '../components/NewsletterOne';
import WeightManageCat from '../components/CategoryComps/WeightManageCat';
import MblFooter from '../components/MblFooter';

const WeightManagePage = () => {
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
           
            <WeightManageCat />
            <NewsletterOne/>
            {/* ShippingOne */}
            <ShippingOne />

            {/* FooterTwo */}
            <FooterOne />

            {/* BottomFooter */}
            <BottomFooter />
            <MblFooter/>

        </div>
  )
}

export default WeightManagePage
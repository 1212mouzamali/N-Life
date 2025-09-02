import React from 'react';
import Preloader from "../helper/Preloader";
import ColorInit from "../helper/ColorInit";
import BottomFooter from "../components/BottomFooter";
import ShippingOne from "../components/ShippingOne";
import ScrollToTop from "react-scroll-to-top";
import HeaderOne from "../components/HeaderOne";
import FooterOne from "../components/FooterOne";
import MegaDiscCompo from '../components/MegaDiscCompo';
import MblFooter from '../components/MblFooter';
const MegaDiscPage = () => {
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
            {/* MegaDiscCompo */}
            <MegaDiscCompo />
            {/* ShippingOne */}
            <ShippingOne />

            {/* FooterTwo */}
            <FooterOne />

            {/* BottomFooter */}
            <BottomFooter />
            <MblFooter />

        </div>
    )
}

export default MegaDiscPage;
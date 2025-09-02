import React from 'react';
import Preloader from "../helper/Preloader";
import HeaderOne from "../components/HeaderOne";
import RecommendedOne from "../components/RecommendedOne";
import NewsletterOne from "../components/NewsletterOne";
import FooterOne from "../components/FooterOne";
import BottomFooter from "../components/BottomFooter";
import ScrollToTop from "react-scroll-to-top";
import ColorInit from "../helper/ColorInit";

import AboutCompo from '../components/AboutCompo';
import MblFooter from '../components/MblFooter';

const AboutPage = () => {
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

            {/* FaqCompo */}
            <AboutCompo />

            {/* NewsletterOne */}
            <NewsletterOne />
            {/* RecommendedOne */}
            <RecommendedOne />

            {/* FooterOne */}
            <FooterOne />

            {/* BottomFooter */}
            <BottomFooter />
            <MblFooter/>

        </div>
    )
}

export default AboutPage;
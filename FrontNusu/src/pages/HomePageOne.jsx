import React from "react";
import Preloader from "../helper/Preloader";
import HeaderOne from "../components/HeaderOne";
import FeatureOne from "../components/FeatureOne";
import RecommendedOne from "../components/RecommendedOne";
import OrganicOne from "../components/OrganicOne";
import ShortProductOne from "../components/ShortProductOne";
import Vitamins from "../components/Vitamins";
import ShippingOne from "../components/ShippingOne";
import NewsletterOne from "../components/NewsletterOne";
import FooterOne from "../components/FooterOne";
import BottomFooter from "../components/BottomFooter";
import ScrollToTop from "react-scroll-to-top";
import ColorInit from "../helper/ColorInit";
import ShopbyCategory from "../components/ShopbyCategory";
import HappyCustomers from "../components/HappyCustomers";
import HealthSnack from "../components/HealthSnack";
import ComboOffer from "../components/ComboOffer";
import FeaturedProducts from "../components/FeaturedProducts";
import HomeBanner from "../components/HomeBanner";
import AboveDealCompo from "../components/AboveDealCompo";
import MblFooter from "../components/MblFooter";
import BelowCombo from "../components/BelowCombo";

const HomePageOne = () => {

  return (

    <>
      {/* Preloader */}
      <Preloader />
      {/* ScrollToTop */}
      <ScrollToTop smooth color="#0095F6" />
      {/* ColorInit */}
      <ColorInit color={false} />
      {/* HeaderOne */}
      <HeaderOne />
      {/* FeatureOne */}



      {/* Responsive container */}
      <div className="d-flex flex-column w-100">
        {/* On large screens: FeatureOne first, HomeBanner second */}
        <div className="order-lg-0 order-1">
          <FeatureOne />
        </div>

        {/* On large screens: HomeBanner second, on smaller screens first */}
        <div className="order-lg-1 order-0">
          <HomeBanner />
        </div>
      </div>




      <FeaturedProducts />
      <ComboOffer />
      <BelowCombo />
      {/* HealthSnack */}
      <HealthSnack />
      {/* FeatureOne */}
      <Vitamins />
      <AboveDealCompo />
      {/* ShortProductOne */}
      <ShortProductOne />
      {/* OrganicOne */}
      <OrganicOne />
      {/* shop by Category */}
      <ShopbyCategory />
      {/* Happy Customers */}
      <HappyCustomers />
      {/* NewsletterOne */}
      <NewsletterOne />
      {/* RecommendedOne */}
      <RecommendedOne />
      {/* ShippingOne */}
      <ShippingOne />
      {/* FooterOne */}
      <FooterOne />
      {/* BottomFooter */}
      <BottomFooter />
      <MblFooter />

    </>
  );
};

export default HomePageOne;

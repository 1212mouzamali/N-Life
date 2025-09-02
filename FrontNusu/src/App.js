import { I18nextProvider } from 'react-i18next';
import { BrowserRouter, Route, Routes } from "react-router-dom";
import RouteScrollToTop from "./helper/RouteScrollToTop";
import HomePageOne from "./pages/HomePageOne";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import AccountPage from "./pages/AccountPage";
import PhosphorIconInit from "./helper/PhosphorIconInit";
import PrivacyPage from "./pages/PrivacyPage";
import Faq from "./pages/Faq";
import ReturnPolicyPage from "./pages/ReturnPolicyPage";
import TermsPage from "./pages/TermsPage";
import OriginalProductsPage from "./pages/OriginalProductsPage";
import ShippingPage from "./pages/ShippingPage";
import AboutPage from "./pages/AboutPage";
import LoginPage from "./pages/LoginPage";
import SignUp from "./pages/SignUp";
import AskqPage from "./pages/ContactUsPage";
import Dashboard from "./pages/Dashboard";
import ComboPage from "./pages/ComboPage";
import NuSuppPage from "./pages/NuSuppPage";
import WellHubPage from "./pages/WellHubPage";
import MegaDiscPage from "./pages/MegaDiscPage";
// import ShopbyCategory from "./components/ShopbyCategory";
import ShopCategoryPage from "./pages/ShopCategoryPage";
import ShopBrandPage from "./pages/ShopBrandPage";
import DealWeak from "./pages/DealWeakPage";
import BodyCare from "./pages/BodyCarePage";
import ContactUsPage from "./pages/ContactUsPage";
import HealthyFoodPage from "./pages/HealthyFoodPage";
import CatalogPage from "./pages/CatalogPage";
import CombUniProdPage from "./pages/CombUniProdPage";
import UniProdShow from "./pages/UniProdShow";
import SportNutritionPage from "./pages/SportNutritionPage";
import HealthyFoodCatPage from "./pages/HealthyFoodCatPage";
import WeightManagePage from "./pages/WeightManagePage";
import FatBurnPage from "./pages/FatBurnPage"
import VitMinCatPage from "./pages/VitMinCatPage";
import HelWellCatPage from "./pages/HelWellCatPage";
import KetoCatPage from "./pages/KetoCatPage";
import HelCareCatPage from "./pages/HelCareCatPage";
import BrandProductsPage from "./pages/BrandProductsPage";
import ProfilePage from "./pages/ProfilePage";
import BeautyCarePage from "./pages/BeautyCarePage";
import ArabicSweetPage from "./pages/ArabicSweetPage";
import AdminLogin from './pages/AdminLogin';
import WishlistPage from './pages/WishlistPage';
import AqTopicPage from './pages/AqTopicPage';
import TrackOrderPage from './pages/TrackOrderPage';
import ForgotPassword from './pages/ForgotPassword';
import ForgotPassRecover from './pages/ForgotPassRecover';



function App() {
  return ( 
      <BrowserRouter>
        <RouteScrollToTop />
        <PhosphorIconInit />
        <Routes>
          <Route exact path='/' element={<HomePageOne />} />
          <Route exact path='/cart' element={<CartPage />} />
          <Route exact path='/checkout' element={<CheckoutPage />} />         
          <Route exact path='/account' element={<AccountPage />} />
          <Route exact path='/contact' element={<ContactUsPage />} />
          <Route exact path='/faq' element={<Faq />} />
          <Route exact path='/privacy' element={<PrivacyPage />} />
          <Route exact path='/returnpolicy' element={<ReturnPolicyPage />} />
          <Route exact path='/terms' element={<TermsPage />} />
          <Route exact path='/originalproducts' element={<OriginalProductsPage />} />
          <Route exact path='/shipping' element={<ShippingPage />} />
          <Route exact path='/about' element={<AboutPage />} />
          <Route exact path='/login' element={<LoginPage />} />
          <Route exact path='/signup' element={<SignUp />} />         
          <Route exact path='/forgotpassword' element={<ForgotPassword />} />         
          <Route exact path='/dashboard' element={<Dashboard />} />
          <Route exact path='/comboshop' element={<ComboPage />} />
          <Route exact path='/megadisc' element={<MegaDiscPage />} />
          <Route exact path='/nusup' element={<NuSuppPage />} />
          <Route exact path='/wellhub' element={<WellHubPage />} />
          <Route exact path='/category' element={<ShopCategoryPage />} />
          <Route exact path='/brand' element={<ShopBrandPage />} />
          <Route exact path='/dealweak' element={<DealWeak />} />
          <Route exact path='/bodycare' element={<BodyCare />} />
          <Route exact path='/beautycare' element={<BeautyCarePage />} />
          <Route exact path='/activewear' element={<BeautyCarePage />} />
          <Route exact path='/arabicsweet' element={<ArabicSweetPage />} />
          <Route exact path='/healthyfoods' element={<HealthyFoodPage />} />
          <Route exact path='/catalog' element={<CatalogPage />} />
          <Route exact path='/sportsnutrition' element={<SportNutritionPage />} />
          <Route exact path='/healthy-foods' element={<HealthyFoodCatPage />} />
          <Route exact path='/weight-management' element={<WeightManagePage />} />
          <Route exact path='/fat-burn' element={<FatBurnPage />} />
          <Route exact path='/vitamins&minerals' element={<VitMinCatPage />} />
          <Route exact path='/health-&-wellness' element={<HelWellCatPage />} />
          <Route exact path='/keto' element={<KetoCatPage />} />
          <Route exact path='/health-care' element={<HelCareCatPage />} />
          <Route exact path='/brand-products' element={<BrandProductsPage />} />
          <Route exact path='/profile' element={<ProfilePage />} />
          <Route exact path='/wishlist' element={<WishlistPage />} />
          <Route exact path='/trackorder' element={<TrackOrderPage />} />
          <Route exact path='/aqtopic/:questionId' element={<AqTopicPage />} />
          <Route exact path='/aa&dd^m' element={<AdminLogin />} />
          <Route exact path='/uniprod/:id' element={<UniProdShow />} />
          <Route exact path='/combouni/:id' element={<CombUniProdPage />} />
          <Route exact path='/forgotrecover' element={<ForgotPassRecover/>} />
        </Routes>
      </BrowserRouter>
   
  );
}

export default App;

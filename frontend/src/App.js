import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SplashScreen from "./components/SplashScreen";
import { LanguageProvider } from "./context/LanguageContext";

/* Pages */
import Home from "./pages/Home";
import Categories from "./pages/Categories";
import Fashion from "./pages/Fashion";
import Makeup from "./pages/Makeup";
import Skincare from "./pages/Skincare";
import Jewellery from "./pages/Jewellery";
import Toys from "./pages/Toys";
import Electronics from "./pages/Electronics";
import Footwear from "./pages/Footwear";
import Bags from "./pages/Bags";              // ✅ BAGS ADDED
import Gift from "./pages/Gift";
import Wallet from "./pages/Wallet";           // ✅ WALLET
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Account from "./pages/Account";
import EditProfile from "./pages/EditProfile";
import Address from "./pages/Address";
import Language from "./pages/Language";
import Coupons from "./pages/Coupons";
import Security from "./pages/Security";
import DeactivateAccount from "./pages/DeactivateAccount";
import ResetPassword from "./pages/ResetPassword";
import DeleteAccount from "./pages/DeleteAccount";
import ProductDetail from "./pages/ProductDetail";
import OrderSummary from "./pages/OrderSummary";
import Help from "./pages/Help";
import Search from "./pages/Search";

/* Order Flow */
import Payment from "./pages/Payment";
import OrderSuccess from "./pages/OrderSuccess";
import Orders from "./pages/Orders";
import OrderTracking from "./pages/OrderTracking";

/* Bottom Navigation */
import BottomNav from "./components/BottomNav";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/fashion" element={<Fashion />} />
          <Route path="/makeup" element={<Makeup />} />
          <Route path="/skincare" element={<Skincare />} />
          <Route path="/jewellery" element={<Jewellery />} />
          <Route path="/toys" element={<Toys />} />
          <Route path="/electronics" element={<Electronics />} />
          <Route path="/footwear" element={<Footwear />} />
          <Route path="/bags" element={<Bags />} />        {/* ✅ BAGS ROUTE */}
          <Route path="/gift" element={<Gift />} />

          {/* 👛 WALLET */}
          <Route path="/wallet" element={<Wallet />} />

          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/account" element={<Account />} />

          {/* Orders */}
          <Route path="/orders" element={<Orders />} />
          <Route path="/track-order" element={<OrderTracking />} />

          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/address" element={<Address />} />
          <Route path="/language" element={<Language />} />
          <Route path="/coupons" element={<Coupons />} />
          <Route path="/security" element={<Security />} />
          <Route path="/deactivate-account" element={<DeactivateAccount />} />
          <Route path="/delete-account" element={<DeleteAccount />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/order-summary" element={<OrderSummary />} />

          {/* Search */}
          <Route path="/search" element={<Search />} />

          {/* Payment */}
          <Route path="/payment" element={<Payment />} />
          <Route path="/order-success" element={<OrderSuccess />} />

          {/* Help */}
          <Route path="/help" element={<Help />} />
        </Routes>

        <BottomNav />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;

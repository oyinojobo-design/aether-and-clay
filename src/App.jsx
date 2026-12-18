import { Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Home from './Home';
import Shop from './Shop';
import ProductDetail from './ProductDetail';
import Checkout from './Checkout';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <CartDrawer />
    </>
  );
}
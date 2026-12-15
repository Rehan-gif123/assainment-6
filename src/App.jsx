import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import Navbar from './components/Navbar';
import Banner from './components/Banner';
import Stats from './components/Stats';
import ProductsSection from './components/ProductsSection';
import Steps from './components/Steps';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  const [cartItems, setCartItems] = useState([]);

  const handleBuyNow = (product) => {
    const alreadyAdded = cartItems.some((item) => item.id === product.id);

    if (alreadyAdded) {
      toast.info(`${product.name} is already in your cart`);
      return;
    }

    setCartItems((prev) => [...prev, product]);
    toast.success(`${product.name} added to cart`);
  };

  const handleRemove = (id) => {
    const product = cartItems.find((item) => item.id === id);
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    toast.success(
      product ? `${product.name} removed from cart` : 'Product removed from cart'
    );
  };

  const handleCheckout = () => {
    setCartItems([]);
    toast.success('Checkout successful! Your cart has been cleared.');
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar cartCount={cartItems.length} />
      <Banner />
      <Stats />
      <ProductsSection
        cartItems={cartItems}
        onBuyNow={handleBuyNow}
        onRemove={handleRemove}
        onCheckout={handleCheckout}
      />
      <Steps />
      <Pricing />
      <CTA />
      <Footer />
      <ToastContainer position="top-right" autoClose={2500} theme="colored" />
    </div>
  );
}

export default App;

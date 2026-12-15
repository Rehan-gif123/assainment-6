import { useState } from 'react';
import products from '../data/products.json';
import ProductCard from './ProductCard';
import Cart from './Cart';

const ProductsSection = ({
  cartItems,
  onBuyNow,
  onRemove,
  onCheckout,
}) => {
  const [activeTab, setActiveTab] = useState('products');

  return (
    <section id="products" className="page-container py-[120px]">
      <div className="mb-10 text-center">
        <h2 className="mb-3 text-[36px] font-extrabold text-[#171717]">
          Premium Digital Tools
        </h2>
        <p className="mx-auto max-w-[640px] text-[16px] leading-7 text-[#6B7280]">
          Choose from our curated collection of premium digital products
          designed to boost your productivity and creativity.
        </p>
      </div>

      <div className="mb-10 flex justify-center">
        <div className="inline-flex rounded-full border border-[#E5E7EB] bg-white p-1">
          <button
            type="button"
            onClick={() => setActiveTab('products')}
            className={`rounded-full px-8 py-2.5 text-[15px] font-semibold transition ${
              activeTab === 'products'
                ? 'bg-brand-gradient text-white'
                : 'bg-transparent text-brand'
            }`}
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('cart')}
            className={`rounded-full px-8 py-2.5 text-[15px] font-semibold transition ${
              activeTab === 'cart'
                ? 'bg-brand-gradient text-white'
                : 'bg-transparent text-brand'
            }`}
          >
            Cart ({cartItems.length})
          </button>
        </div>
      </div>

      {activeTab === 'products' ? (
        <div className="grid grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      ) : (
        <Cart
          cartItems={cartItems}
          onRemove={onRemove}
          onCheckout={onCheckout}
        />
      )}
    </section>
  );
};

export default ProductsSection;

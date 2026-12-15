import { asset } from '../utils/asset';

const Navbar = ({ cartCount }) => {
  return (
    <header className="w-full bg-white">
      <nav className="page-container flex h-[80px] items-center justify-between">
        <a href="#" className="inline-flex items-center">
          <img
            src={asset('images/digi-tools.png')}
            alt="DigiTools"
            className="h-7 w-auto object-contain"
          />
        </a>

        <ul className="flex items-center gap-8 text-[14px] font-medium text-[#4B5563]">
          <li>
            <a href="#products" className="hover:text-brand">
              Products
            </a>
          </li>
          <li>
            <a href="#steps" className="hover:text-brand">
              Features
            </a>
          </li>
          <li>
            <a href="#pricing" className="hover:text-brand">
              Pricing
            </a>
          </li>
          <li>
            <a href="#cta" className="hover:text-brand">
              Testimonials
            </a>
          </li>
          <li>
            <a href="#footer" className="hover:text-brand">
              FAQ
            </a>
          </li>
        </ul>

        <div className="flex items-center gap-5">
          <button
            type="button"
            className="relative text-[#171717]"
            aria-label="Cart"
          >
            <img
              src={asset('images/products/shopping-cart.png')}
              alt="Cart"
              className="h-4 w-4 object-contain"
            />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-gradient px-1 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <a href="#" className="text-[14px] font-medium text-[#171717]">
            Login
          </a>

          <a
            href="#products"
            className="rounded-full bg-brand-gradient px-5 py-2.5 text-[14px] font-semibold text-white"
          >
            Get Started
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

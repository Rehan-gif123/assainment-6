const Navbar = ({ cartCount }) => {
  return (
    <header className="w-full bg-white">
      <nav className="page-container flex h-[80px] items-center justify-between">
        <a href="#" className="text-[22px] font-bold text-brand">
          DigiTools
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
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.8}
              stroke="currentColor"
              className="h-[22px] w-[22px]"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </button>

          <a href="#" className="text-[14px] font-medium text-[#171717]">
            Login
          </a>

          <a
            href="#products"
            className="rounded-full bg-brand px-5 py-2.5 text-[14px] font-semibold text-white"
          >
            Get Started
          </a>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

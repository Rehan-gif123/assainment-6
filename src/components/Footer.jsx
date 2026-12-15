const Footer = () => {
  return (
    <footer id="footer" className="border-t-4 border-brand bg-[#0B0E14] text-white">
      <div className="page-container pb-8 pt-16">
        <div className="grid grid-cols-5 gap-10">
          <div className="col-span-1 pr-4">
            <h3 className="mb-4 text-[20px] font-bold">DigiTools</h3>
            <p className="text-[14px] leading-6 text-[#9CA3AF]">
              Premium digital tools for creators, professionals, and businesses.
              Work smarter with our suite of powerful tools.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-[15px] font-semibold">Product</h4>
            <ul className="space-y-3 text-[14px] text-[#9CA3AF]">
              <li>
                <a href="#steps">Features</a>
              </li>
              <li>
                <a href="#pricing">Pricing</a>
              </li>
              <li>
                <a href="#products">Templates</a>
              </li>
              <li>
                <a href="#products">Integrations</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[15px] font-semibold">Company</h4>
            <ul className="space-y-3 text-[14px] text-[#9CA3AF]">
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
              <li>
                <a href="#">Press</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[15px] font-semibold">Resources</h4>
            <ul className="space-y-3 text-[14px] text-[#9CA3AF]">
              <li>
                <a href="#">Documentation</a>
              </li>
              <li>
                <a href="#">Help Center</a>
              </li>
              <li>
                <a href="#">Community</a>
              </li>
              <li>
                <a href="#">Contact</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-[15px] font-semibold">Social Links</h4>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B0E14]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B0E14]"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H17V5.1C16.7 5 15.7 5 14.6 5c-2.4 0-4 1.4-4 4.1V11H8v3h2.6v8h2.9z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B0E14]"
              >
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                  <path d="M18.9 2H22l-6.8 7.8L23 22h-6.4l-5-6.5L6 22H2.9l7.3-8.3L1.5 2H8l4.5 5.9L18.9 2zm-1.1 18h1.8L6.3 3.9H4.4L17.8 20z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between border-t border-white/10 pt-6 text-[13px] text-[#9CA3AF]">
          <p>© 2026 Digitools. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

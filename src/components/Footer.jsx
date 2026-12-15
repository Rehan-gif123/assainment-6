const Footer = () => {
  return (
    <footer id="footer" className="bg-[#101727] text-white">
      <div className="h-1 w-full bg-brand-gradient"></div>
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
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white"
              >
                <svg
                  width="40"
                  height="40"
                  viewBox="1180 164 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M1203.49 175.667H1196.51C1193.47 175.667 1191.67 177.475 1191.67 180.508V187.483C1191.67 190.525 1193.47 192.333 1196.51 192.333H1203.48C1206.52 192.333 1208.32 190.525 1208.32 187.492V180.508C1208.33 177.475 1206.52 175.667 1203.49 175.667ZM1200 187.233C1198.22 187.233 1196.77 185.783 1196.77 184C1196.77 182.217 1198.22 180.767 1200 180.767C1201.78 180.767 1203.23 182.217 1203.23 184C1203.23 185.783 1201.78 187.233 1200 187.233ZM1204.93 179.733C1204.89 179.833 1204.83 179.925 1204.76 180.008C1204.67 180.083 1204.58 180.142 1204.48 180.183C1204.38 180.225 1204.27 180.25 1204.17 180.25C1203.94 180.25 1203.73 180.167 1203.57 180.008C1203.5 179.925 1203.44 179.833 1203.4 179.733C1203.36 179.633 1203.33 179.525 1203.33 179.417C1203.33 179.308 1203.36 179.2 1203.4 179.1C1203.44 178.992 1203.5 178.908 1203.57 178.825C1203.77 178.633 1204.06 178.542 1204.32 178.6C1204.38 178.608 1204.43 178.625 1204.48 178.65C1204.53 178.667 1204.58 178.692 1204.63 178.725C1204.67 178.75 1204.72 178.792 1204.76 178.825C1204.83 178.908 1204.89 178.992 1204.93 179.1C1204.97 179.2 1205 179.308 1205 179.417C1205 179.525 1204.97 179.633 1204.93 179.733Z"
                    fill="#101727"
                  />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white"
              >
                <svg
                  width="40"
                  height="40"
                  viewBox="1232 164 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M1260.33 187.492C1260.33 190.525 1258.52 192.333 1255.49 192.333H1254.5C1254.04 192.333 1253.67 191.958 1253.67 191.5V186.692C1253.67 186.467 1253.85 186.275 1254.07 186.275L1255.54 186.25C1255.66 186.242 1255.76 186.158 1255.78 186.042L1256.07 184.45C1256.1 184.3 1255.98 184.158 1255.82 184.158L1254.05 184.183C1253.82 184.183 1253.63 184 1253.62 183.775L1253.59 181.733C1253.59 181.6 1253.7 181.483 1253.84 181.483L1255.84 181.45C1255.98 181.45 1256.09 181.342 1256.09 181.2L1256.06 179.2C1256.06 179.058 1255.95 178.95 1255.81 178.95L1253.56 178.983C1252.17 179.008 1251.07 180.142 1251.1 181.525L1251.14 183.817C1251.15 184.05 1250.97 184.233 1250.73 184.242L1249.73 184.258C1249.59 184.258 1249.48 184.367 1249.48 184.508L1249.51 186.092C1249.51 186.233 1249.62 186.342 1249.76 186.342L1250.76 186.325C1250.99 186.325 1251.17 186.508 1251.18 186.733L1251.26 191.483C1251.27 191.95 1250.89 192.333 1250.42 192.333H1248.51C1245.47 192.333 1243.67 190.525 1243.67 187.483V180.508C1243.67 177.475 1245.47 175.667 1248.51 175.667H1255.49C1258.52 175.667 1260.33 177.475 1260.33 180.508V187.492V187.492Z"
                    fill="#101727"
                  />
                </svg>
              </a>
              <a
                href="#"
                aria-label="X"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white"
              >
                <svg
                  width="40"
                  height="40"
                  viewBox="1284 164 40 40"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M1305.52 183.183L1311.48 176.408H1310.07L1304.9 182.291L1300.76 176.408H1296L1302.25 185.304L1296 192.408H1297.41L1302.87 186.196L1307.24 192.408H1312L1305.52 183.183H1305.52ZM1303.59 185.382L1302.96 184.496L1297.92 177.448H1300.09L1304.15 183.136L1304.79 184.022L1310.07 191.416H1307.9L1303.59 185.382V185.382Z"
                    fill="#101727"
                  />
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

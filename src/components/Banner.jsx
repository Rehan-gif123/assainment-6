const Banner = () => {
  return (
    <section className="page-container pb-[60px] pt-10">
      <div className="grid grid-cols-2 items-center gap-[60px]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-brand-soft px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-brand"></span>
            <span className="text-[13px] font-medium text-brand">
              New: AI-Powered Tools Available
            </span>
          </div>

          <h1 className="mb-5 text-[48px] font-extrabold leading-[1.15] tracking-tight text-[#171717]">
            Supercharge Your Digital Workflow
          </h1>

          <p className="mb-8 max-w-[480px] text-[16px] leading-7 text-[#6B7280]">
            Access premium AI tools, design assets, templates, and productivity
            software—all in one place. Start creating faster today.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#products"
              className="rounded-full bg-brand px-7 py-3 text-[15px] font-semibold text-white"
            >
              Explore Products
            </a>
            <a
              href="#steps"
              className="inline-flex items-center gap-2 rounded-full border border-brand px-7 py-3 text-[15px] font-semibold text-brand"
            >
              <img src="/images/Play.png" alt="" className="h-4 w-4" />
              Watch Demo
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[20px]">
          <img
            src="/images/banner.png"
            alt="Digital workflow tools"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Banner;

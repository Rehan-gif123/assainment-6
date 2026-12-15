const CTA = () => {
  return (
    <section id="cta" className="bg-brand-gradient py-20 text-white">
      <div className="page-container text-center">
        <h2 className="mb-4 text-[36px] font-extrabold">
          Ready To Transform Your Workflow?
        </h2>
        <p className="mx-auto mb-8 max-w-[640px] text-[16px] leading-7 text-white/90">
          Join thousands of professionals who are already using Digitools to
          work smarter. Start your free trial today.
        </p>

        <div className="mb-6 flex items-center justify-center gap-4">
          <a
            href="#products"
            className="rounded-full bg-white px-8 py-3 text-[15px] font-semibold text-brand"
          >
            Explore Products
          </a>
          <a
            href="#pricing"
            className="rounded-full border border-white px-8 py-3 text-[15px] font-semibold text-white"
          >
            View Pricing
          </a>
        </div>

        <p className="text-[13px] text-white/80">
          14-day free trial • No credit card required • Cancel anytime
        </p>
      </div>
    </section>
  );
};

export default CTA;

const plans = [
  {
    name: 'Starter',
    description: 'Perfect for getting started',
    price: 0,
    features: [
      'Access to 10 free tools',
      'Basic templates',
      'Community support',
      '1 project per month',
    ],
    button: 'Get Started Free',
    featured: false,
  },
  {
    name: 'Pro',
    description: 'Best for professionals',
    price: 29,
    features: [
      'Access to all premium tools',
      'Unlimited templates',
      'Priority support',
      'Unlimited projects',
      'Cloud sync',
      'Advanced analytics',
    ],
    button: 'Start Pro Trial',
    featured: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    description: 'For teams and businesses',
    price: 99,
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Custom integrations',
      'Dedicated support',
      'SLA guarantee',
      'Custom branding',
    ],
    button: 'Contact Sales',
    featured: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="page-container py-[120px]">
      <div className="mb-12 text-center">
        <h2 className="mb-3 text-[36px] font-extrabold text-[#171717]">
          Simple, Transparent Pricing
        </h2>
        <p className="text-[16px] text-[#6B7280]">
          Choose the plan that fits your needs. Upgrade or downgrade anytime.
        </p>
      </div>

      <div className="grid grid-cols-3 items-stretch gap-8">
        {plans.map((plan) => (
          <article
            key={plan.name}
            className={`relative flex flex-col rounded-[20px] p-8 ${
              plan.featured
                ? 'bg-brand-gradient text-white shadow-lg'
                : 'border border-[#E5E7EB] bg-white shadow-sm'
            }`}
          >
            {plan.badge && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[#FDE68A] px-4 py-1 text-[12px] font-semibold text-[#92400E]">
                {plan.badge}
              </span>
            )}

            <h3
              className={`text-[22px] font-bold ${
                plan.featured ? 'text-white' : 'text-[#171717]'
              }`}
            >
              {plan.name}
            </h3>
            <p
              className={`mt-1 text-[14px] ${
                plan.featured ? 'text-white/80' : 'text-[#6B7280]'
              }`}
            >
              {plan.description}
            </p>

            <p className="mt-6">
              <span className="text-[40px] font-extrabold">${plan.price}</span>
              <span
                className={`ml-1 text-[16px] ${
                  plan.featured ? 'text-white/80' : 'text-[#6B7280]'
                }`}
              >
                /Month
              </span>
            </p>

            <ul className="mt-6 flex-1 space-y-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-[14px]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      plan.featured ? 'text-white' : 'text-[#22C55E]'
                    }`}
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {feature}
                </li>
              ))}
            </ul>

            <button
              type="button"
              className={`btn mt-8 h-12 min-h-0 w-full rounded-full border-none text-[15px] font-semibold normal-case ${
                plan.featured
                  ? 'bg-white text-brand hover:bg-white/90'
                  : 'bg-brand-gradient text-white hover:opacity-90'
              }`}
            >
              {plan.button}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Pricing;

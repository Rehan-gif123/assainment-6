import { asset } from '../utils/asset';

const steps = [
  {
    id: '01',
    title: 'Create Account',
    description:
      'Sign up for free in seconds. No credit card required to get started.',
    icon: asset('images/user.png'),
  },
  {
    id: '02',
    title: 'Choose Products',
    description:
      'Browse our catalog and select the tools that fit your needs.',
    icon: asset('images/package.png'),
  },
  {
    id: '03',
    title: 'Start Creating',
    description:
      'Download and start using your premium tools immediately.',
    icon: asset('images/rocket.png'),
  },
];

const Steps = () => {
  return (
    <section id="steps" className="bg-[#F9FAFB] py-[120px]">
      <div className="page-container">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-[36px] font-extrabold text-[#171717]">
            Get Started In 3 Steps
          </h2>
          <p className="text-[16px] text-[#6B7280]">
            Start using premium digital tools in minutes, not hours.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-8">
          {steps.map((step) => (
            <article
              key={step.id}
              className="relative rounded-[20px] border border-[#E5E7EB] bg-white px-8 py-10 text-center shadow-sm"
            >
              <span className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-brand-gradient text-[13px] font-bold text-white">
                {step.id}
              </span>

              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-brand-soft">
                <img
                  src={step.icon}
                  alt=""
                  className="h-8 w-8 object-contain"
                />
              </div>

              <h3 className="mb-3 text-[20px] font-bold text-[#171717]">
                {step.title}
              </h3>
              <p className="text-[14px] leading-6 text-[#6B7280]">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;

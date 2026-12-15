const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '200+', label: 'Premium Tools' },
  { value: '4.9', label: 'Rating' },
];

const Stats = () => {
  return (
    <section className="bg-brand-gradient py-12 text-white">
      <div className="page-container">
        <div className="grid grid-cols-3 divide-x divide-white/40 text-center">
          {stats.map((item) => (
            <div key={item.label} className="px-6">
              <p className="text-[40px] font-extrabold leading-none">
                {item.value}
              </p>
              <p className="mt-2 text-[16px] font-medium opacity-95">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;

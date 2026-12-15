import { asset } from '../utils/asset';

const tagStyles = {
  'best-seller': 'bg-[#FDE7C7] text-[#B45309]',
  popular: 'bg-[#EDE4FF] text-[#4F39F6]',
  new: 'bg-[#DCFCE7] text-[#15803D]',
};

const formatPeriod = (period) => {
  if (period === 'monthly') return '/Mo';
  if (period === 'yearly') return '/Year';
  return '/One-Time';
};

const ProductCard = ({ product, onBuyNow }) => {
  return (
    <article className="relative flex h-full flex-col rounded-[16px] border border-[#E5E7EB] bg-white p-6 shadow-sm">
      <span
        className={`absolute right-5 top-5 rounded-full px-3 py-1 text-[12px] font-semibold ${
          tagStyles[product.tagType] || 'bg-gray-100 text-gray-700'
        }`}
      >
        {product.tag}
      </span>

      <div className="mb-4 flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F9FAFB]">
        <img
          src={asset(product.icon)}
          alt=""
          width={32}
          height={32}
          className="h-8 w-8 object-contain"
        />
      </div>

      <h3 className="mb-2 text-[20px] font-bold text-[#171717]">
        {product.name}
      </h3>

      <p className="mb-4 min-h-[48px] text-[14px] leading-6 text-[#6B7280]">
        {product.description}
      </p>

      <p className="mb-4 text-[28px] font-extrabold text-[#171717]">
        <span>{`$${product.price}`}</span>
        <span className="text-[16px] font-semibold text-[#6B7280]">
          {formatPeriod(product.period)}
        </span>
      </p>

      <ul className="mb-6 flex-1 space-y-2.5">
        {product.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2 text-[14px] text-[#374151]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="mt-0.5 h-4 w-4 shrink-0 text-[#22C55E]"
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
        onClick={() => onBuyNow(product)}
        className="btn h-12 min-h-0 w-full rounded-full border-none bg-brand-gradient text-[15px] font-semibold normal-case text-white hover:opacity-90"
      >
        Buy Now
      </button>
    </article>
  );
};

export default ProductCard;

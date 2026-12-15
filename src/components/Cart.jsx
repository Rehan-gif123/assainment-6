const Cart = ({ cartItems, onRemove, onCheckout }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="mx-auto w-full max-w-[720px] rounded-[16px] border border-[#E5E7EB] bg-white p-8 shadow-sm">
      <h3 className="mb-6 text-[22px] font-bold text-[#171717]">Your Cart</h3>

      {cartItems.length === 0 ? (
        <p className="py-10 text-center text-[16px] text-[#6B7280]">
          Your cart is empty. Add some products to get started.
        </p>
      ) : (
        <>
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-[12px] bg-[#F9FAFB] px-4 py-3"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F9FAFB]">
                    <img
                      src={item.icon}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 object-contain"
                    />
                  </div>
                  <div>
                    <p className="text-[16px] font-semibold text-[#171717]">
                      {item.name}
                    </p>
                    <p className="text-[14px] text-[#6B7280]">${item.price}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onRemove(item.id)}
                  className="text-[14px] font-medium text-[#EF4444] hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-[#E5E7EB] pt-5">
            <span className="text-[16px] text-[#6B7280]">Total:</span>
            <span className="text-[28px] font-extrabold text-[#171717]">
              ${total}
            </span>
          </div>

          <button
            type="button"
            onClick={onCheckout}
            className="btn mt-6 h-12 min-h-0 w-full rounded-full border-none bg-brand-gradient text-[16px] font-semibold normal-case text-white hover:opacity-90"
          >
            Proceed To Checkout
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;

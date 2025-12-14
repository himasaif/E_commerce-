export const checkoutPreview = async (userId, sessionToken) => {
  const cart = await cartRepo.getActiveCart(sessionToken, userId);

  if (!cart || !cart.items || cart.items.length === 0) {
    return {
      cart: null,
      totals: { subtotal: 0, totalQty: 0, itemCount: 0 },
    };
  }

  const subtotal = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const totalQty = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    cart,
    totals: { subtotal, totalQty, itemCount: cart.items.length },
  };
};

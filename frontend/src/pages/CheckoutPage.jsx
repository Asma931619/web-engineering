import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../store/cartSlice";

export default function CheckoutPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = () => {
    dispatch(clearCart());
    setOrderConfirmed(true);
  };

  return (
    <div>
      <h2>Checkout</h2>

      {orderConfirmed ? (
        <div style={{ padding: "14px", border: "1px solid green" }}>
          <h3>Order Confirmed!</h3>
          <p>Your mock payment was successful and your cart has been cleared.</p>
        </div>
      ) : items.length === 0 ? (
        <p>No items in cart to checkout.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                {item.name} — Qty: {item.quantity} — Subtotal: $
                {item.price * item.quantity}
              </li>
            ))}
          </ul>
          <p>
            <strong>Total Amount: ${totalAmount}</strong>
          </p>
          <button
            onClick={handlePlaceOrder}
            style={{ padding: "8px 14px", cursor: "pointer" }}
          >
            Place Order (Mock Payment)
          </button>
        </>
      )}
    </div>
  );
}
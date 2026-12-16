import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart, removeFromCart } from "../store/cartSlice";

export default function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div>
      <h2>Shopping Cart ({totalCount} items)</h2>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <table
            border="1"
            cellPadding="8"
            cellSpacing="0"
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginBottom: "14px"
            }}
          >
            <thead>
              <tr>
                <th style={{ textAlign: "left" }}>Product</th>
                <th style={{ textAlign: "left" }}>Price</th>
                <th style={{ textAlign: "left" }}>Quantity</th>
                <th style={{ textAlign: "left" }}>Subtotal</th>
                <th style={{ textAlign: "left" }}>Remove</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>${item.price}</td>
                  <td>{item.quantity}</td>
                  <td>${item.price * item.quantity}</td>
                  <td>
                    <button onClick={() => dispatch(removeFromCart(item.id))}>
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <strong>Total Price: ${totalAmount}</strong>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
              <Link to="/checkout">Proceed to Checkout</Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
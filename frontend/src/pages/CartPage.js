import React from "react";
import { useNavigate } from "react-router-dom";
import { formatPrice } from "../price";
import { useCart } from "../components/CartContext";
import { Button, Card } from "../components/ui";

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  const navigate = useNavigate();

  const handleChangeQuantity = (productId, delta) => {
    const product = cart.find((p) => p.id === productId);
    if (!product) return;
    const newQuantity = product.quantity + delta;
    if (newQuantity <= 0) removeFromCart(productId);
    else updateQuantity(productId, newQuantity);
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div className="page">
      <h1 className="title-page mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <Card className="p-8 text-center text-muted">Your cart is empty.</Card>
      ) : (
        <>
          <div className="table-wrap mb-6">
            <table className="data-table data-table-stack">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div className="flex items-center gap-3 min-w-[180px]">
                        {item.img && (
                          <img
                            src={`http://localhost:5000${item.img}`}
                            alt={item.name}
                            className="w-14 h-14 object-contain"
                          />
                        )}
                        <span className="font-medium">{item.name}</span>
                      </div>
                    </td>
                    <td data-label="Price">{formatPrice(item.price)}</td>
                    <td data-label="Quantity">
                      <div className="flex items-center gap-3">
                        <Button variant="outline" size="sm" onClick={() => handleChangeQuantity(item.id, -1)}>
                          -
                        </Button>
                        {item.quantity}
                        <Button variant="outline" size="sm" onClick={() => handleChangeQuantity(item.id, 1)}>
                          +
                        </Button>
                      </div>
                    </td>
                    <td data-label="Total" className="font-semibold">{formatPrice(item.price * item.quantity)}</td>
                    <td>
                      <Button variant="danger" size="sm" onClick={() => removeFromCart(item.id)}>
                        Remove
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap justify-between items-center gap-4">
            <Button variant="danger" onClick={clearCart}>
              Clear Cart
            </Button>
            <div className="flex items-center gap-4 ml-auto">
              <p className="title-sub">Total: {formatPrice(totalPrice)}</p>
              <Button onClick={() => navigate("/checkout")}>Checkout</Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;

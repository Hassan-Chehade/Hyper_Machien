import React, { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../components/AuthContext";
import { useCart } from "../components/CartContext";
import { formatPrice } from "../price";
import { Button, Card, Field } from "../components/ui";

const Checkout = () => {
  const { user, logout } = useAuth();
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", phone: "", address: "", city: "", notes: "" });
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [order, setOrder] = useState(null);

  if (!user || user.role !== "user") return <Navigate to="/login" replace />;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const placeOrder = async (e) => {
    e.preventDefault();
    setError("");
    setSending(true);
    try {
      const res = await axios.post("http://localhost:5000/api/orders", {
        ...form,
        items: cart.map(({ id, quantity }) => ({ id, quantity })),
      });
      setOrder(res.data);
      clearCart();
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate("/login");
        return;
      }
      setError(err.response?.data?.message || "Could not place the order");
    }
    setSending(false);
  };

  if (order)
    return (
      <div className="page">
        <Card className="max-w-xl mx-auto p-8 text-center">
          <h1 className="title-page mb-3 text-success">Thank you!</h1>
          <p className="mb-1">Your order number is #{order.orderId}.</p>
          <p className="mb-6 text-muted">Please have {formatPrice(order.total)} ready to pay on delivery.</p>
          <Button as={Link} to="/products">Continue shopping</Button>
        </Card>
      </div>
    );

  if (cart.length === 0)
    return (
      <div className="page">
        <Card className="max-w-xl mx-auto p-8 text-center">
          <p className="mb-6 text-muted">Your cart is empty.</p>
          <Button as={Link} to="/products">Browse products</Button>
        </Card>
      </div>
    );

  return (
    <div className="page">
      <h1 className="title-page mb-6">Checkout</h1>
      <div className="grid md:grid-cols-[3fr_2fr] gap-6 items-start">
        <Card className="p-6">
          <form onSubmit={placeOrder} className="flex flex-col gap-4">
            <Field label="Full name" name="name" placeholder="Full name" autoComplete="name" maxLength={100} required value={form.name} onChange={change} />
            <Field label="Phone number" name="phone" type="tel" placeholder="Phone number" autoComplete="tel" maxLength={30} required value={form.phone} onChange={change} />
            <Field label="Street address" name="address" placeholder="Street address" autoComplete="street-address" maxLength={255} required value={form.address} onChange={change} />
            <Field label="City" name="city" placeholder="City" autoComplete="address-level2" maxLength={100} required value={form.city} onChange={change} />
            <Field label="Delivery notes (optional)" as="textarea" rows={3} name="notes" placeholder="Delivery notes (optional)" maxLength={500} value={form.notes} onChange={change} />
            <p className="text-sm text-muted">Payment: cash on delivery</p>
            {error && <p className="text-sm text-danger">{error}</p>}
            <Button type="submit" disabled={sending} className="w-full">
              {sending ? "Placing order..." : "Place order"}
            </Button>
          </form>
        </Card>

        <Card className="p-6">
          <h2 className="title-card mb-3">Your order</h2>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between gap-3 py-1 text-sm">
              <span>{item.name} x {item.quantity}</span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="flex justify-between border-t border-line mt-3 pt-3 font-semibold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Checkout;

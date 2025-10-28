import React from "react";
import { useSelector } from "react-redux";
import CartItem from "../components/CartItem";
import { Link } from "react-router-dom";

const CartPage = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Your Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty. <Link to="/products">Go Shopping!</Link></p>
      ) : (
        <>
          {cartItems.map(item => <CartItem key={item.id} item={item} />)}
          <h2>Total Price: ${totalPrice}</h2>
          <div>
            <Link to="/products"><button style={{ marginRight: "10px" }}>Continue Shopping</button></Link>
            <button>Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;

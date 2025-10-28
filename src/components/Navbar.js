import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav style={{ padding: "10px", background: "#a3d9a5" }}>
      <Link to="/" style={{ margin: "0 10px" }}>Home</Link>
      <Link to="/products" style={{ margin: "0 10px" }}>Plants</Link>
      <Link to="/cart" style={{ margin: "0 10px" }}>Cart ({totalQuantity})</Link>
    </nav>
  );
};

export default Navbar;

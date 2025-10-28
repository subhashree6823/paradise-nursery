import React from "react";
import { useDispatch } from "react-redux";
import { increaseQuantity, decreaseQuantity, removeFromCart } from "../redux/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  return (
    <div style={{ border: "1px solid gray", margin: "10px", padding: "10px", display: "flex", alignItems: "center" }}>
      <img src={item.image} alt={item.name} width="100" />
      <div style={{ marginLeft: "10px" }}>
        <h3>{item.name}</h3>
        <p>Unit Price: ${item.price}</p>
        <p>Total: ${item.price * item.quantity}</p>
        <div>
          <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
          <span style={{ margin: "0 10px" }}>{item.quantity}</span>
          <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
          <button onClick={() => dispatch(removeFromCart(item.id))} style={{ marginLeft: "10px" }}>Delete</button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;

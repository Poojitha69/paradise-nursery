import React from "react";
import { useDispatch } from "react-redux";
import { removeItem, increaseQty, decreaseQty } from "../redux/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <img src={item.img} alt={item.name} />
      <h4>{item.name}</h4>
      <p>₹{item.price}</p>

      <div className="qty-controls">
        <button onClick={() => dispatch(decreaseQty(item.id))}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => dispatch(increaseQty(item.id))}>+</button>
      </div>

      <p>Total: ₹{item.price * item.quantity}</p>
      <button className="delete" onClick={() => dispatch(removeItem(item.id))}>
        Delete
      </button>
    </div>
  );
}

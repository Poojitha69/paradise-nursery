import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

export default function ProductCard({ plant }) {
  const dispatch = useDispatch();

  return (
    <div className="card">
      <img src={plant.img} alt={plant.name} />
      <h3>{plant.name}</h3>
      <p>{plant.desc}</p>
      <p>₹{plant.price}</p>
      <button onClick={() => dispatch(addToCart(plant))}>
        Add to Cart
      </button>
    </div>
  );
}

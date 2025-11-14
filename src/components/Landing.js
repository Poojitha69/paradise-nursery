import React from "react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="landing">
      <h1>Welcome to Paradise Nursery 🌿</h1>
      <p>Your home for aromatic & medicinal plants</p>
      <Link to="/products" className="btn">Shop Now</Link>
    </div>
  );
}

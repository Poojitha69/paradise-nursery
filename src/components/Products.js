import React from "react";
import ProductCard from "./ProductCard";
import { plants } from "../data";

export default function Products() {
  return (
    <div className="products-page">
      <h2>Aromatic Plants</h2>
      <div className="product-grid">
        {plants
          .filter((p) => p.category === "Aromatic")
          .map((plant) => (
            <ProductCard key={plant.id} plant={plant} />
          ))}
      </div>

      <h2>Medicinal Plants</h2>
      <div className="product-grid">
        {plants
          .filter((p) => p.category === "Medicinal")
          .map((plant) => (
            <ProductCard key={plant.id} plant={plant} />
          ))}
      </div>
    </div>
  );
}

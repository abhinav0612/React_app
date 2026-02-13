import React from "react";
import "./ProductCard.css";

function ProductCard({ title, price, image, category, rating, inStock, stockCount }) {
  return (
    <div className="card">
      <img src={image} alt={title} />
      <h2>{title}</h2>
      <p>Category: {category}</p>
      <p>Price: ₹{price}</p>
      <p>Rating: ⭐ {rating}</p>
      <p style={{ color: inStock ? "green" : "red" }}>
        {inStock ? `In Stock (${stockCount})` : "Out of Stock"}
      </p>
      <button disabled={!inStock}>
        {inStock ? "Add to Cart" : "Not Available"}
      </button>
    </div>
  );
}

export default ProductCard;

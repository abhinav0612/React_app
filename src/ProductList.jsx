import React from "react";
import "./ProductList.css";

const products = [
  { id: 1, name: "Wireless Headphones", price: 129.99, inStock: true },
  { id: 2, name: "Mechanical Keyboard", price: 89.99, inStock: false },
  { id: 3, name: "Smart Watch", price: 199.99, inStock: true },
];

export default function ProductList() {
  return (
    <section className="plist">
      <h2 className="plist__title">🛒 Products</h2>

      <div className="plist__grid">
        {products.map((p) => (
          <article key={p.id} className="pCard">
            <div className="pCard__imgWrap">
              <div className="pCard__imgPlaceholder" />
            </div>

            <div className="pCard__body">
              <h3 className="pCard__name">{p.name}</h3>
              <p className="pCard__price">${p.price.toFixed(2)}</p>

              <span className={`pCard__pill ${p.inStock ? "ok" : "bad"}`}>
                {p.inStock ? "In Stock" : "Out of Stock"}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

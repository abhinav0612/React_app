import React from "react";
import ProductList from "./ProductList";
import LibraryApp from "./LibraryApp";
import PeopleDemo from "./PeopleDemo";

function App() {
  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ marginTop: 0 }}>React Mini Projects</h1>

      <ProductList />
      <div style={{ height: "18px" }} />

      <LibraryApp />
      <div style={{ height: "18px" }} />

      <PeopleDemo />
    </div>
  );
}

export default App;


import { useState } from "react";
import { useProducts } from "../../../app/context/ProductContext";
import "../../styles/ManageProduct.css";

function ManageProducts() {
  const { products, deleteProduct, updateProduct } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      deleteProduct(id);
    }
  }

  function handleEdit(product) {
    const newPrice = window.prompt(
      "Enter new product price:",
      product.price
    );

    if (newPrice === null) return;

    if (newPrice.trim() === "" || Number(newPrice) <= 0) {
      alert("Please enter a valid price.");
      return;
    }

    updateProduct(product.id, {
      price: Number(newPrice)
    });
  }

  return (
    <div className="manage-products">

      <div className="manage-heading">
        <div>
          <h1>My Products</h1>
          <p>Manage all your shop products here.</p>
        </div>

        <span>Total Products: {products.length}</span>
      </div>

      <div className="product-filters">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Footwear">Footwear</option>
          <option value="Fashion">Fashion</option>
          <option value="Furniture">Furniture</option>
          <option value="Home Appliances">Home Appliances</option>
          <option value="Other">Other</option>
        </select>

      </div>

      <div className="products-table-wrapper">

        <table className="products-table">

          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>

                <td>
                  <div className="product-info">
                   {product.image ? (
             <img
             src={product.image}
             alt={product.name}
             onError={(e) => {
             e.currentTarget.style.display = "none";
            }}
           />
           ) : (
          <div className="product-info">
  <img
    src="/models/Apanikah.webp"
    alt="Apanikah"
    className="product-icon"
  />
  <span>{product.name}</span>
</div>
             )}
                    <span>{product.name}</span>
                  </div>
                </td>

                <td>{product.category}</td>

                <td>₹{product.price}</td>

                <td>{product.stock}</td>

                <td>
                  <span className={
                    product.stock > 0
                      ? "product-status available"
                      : "product-status unavailable"
                  }>
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                  </span>
                </td>

                <td>
                  <div className="product-actions">

                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>

                  </div>
                </td>

              </tr>
            ))}
          </tbody>

        </table>

        {filteredProducts.length === 0 && (
          <p className="no-products">No products found.</p>
        )}

      </div>

    </div>
  );
}

export default ManageProducts;

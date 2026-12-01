
import { useState, useEffect } from "react";
import { useProducts } from "../../../app/context/ProductContext";
import "../../styles/Addproduct.css";

function AddProduct() {
  const { addProduct } = useProducts();

  const [product, setProduct] = useState({
    name: "",
    category: "",
    description: "",
    price: "",
    stock: ""
  });

  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [model, setModel] = useState(null);
  const [loading, setLoading] = useState(false);

  // Generate image previews
  useEffect(() => {
    const urls = images.map((image) =>
      URL.createObjectURL(image)
    );

    setImagePreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  // Handle input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setProduct((previous) => ({
      ...previous,
      [name]: value
    }));
  }

  // Handle image selection
  function handleImageChange(e) {
    const selectedImages = Array.from(e.target.files);

    const validImages = selectedImages.filter((file) =>
      file.type.startsWith("image/")
    );

    setImages((previous) => [
      ...previous,
      ...validImages
    ]);

    e.target.value = "";
  }

  // Remove selected image
  function removeImage(index) {
    setImages((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  // Handle 3D model selection
  function handleModelChange(e) {
    const selectedModel = e.target.files[0];

    if (selectedModel) {
      setModel(selectedModel);
    }
  }

  // Submit product
  async function handleSubmit(e) {
    e.preventDefault();

    if (product.description.trim().length < 5) {
      alert("Description must contain at least 5 characters.");
      return;
    }

    if (!product.name.trim() || !product.category) {
      alert("Please fill all required fields.");
      return;
    }

    const newProduct = {
      ...product,
      name: product.name.trim(),
      description: product.description.trim(),
      price: Number(product.price),
      stock: Number(product.stock),

      // File uploads will be integrated separately
      images: [],
      model3D: ""
    };

    try {
      setLoading(true);

      await addProduct(newProduct);

      alert("Product added successfully!");

      setProduct({
        name: "",
        category: "",
        description: "",
        price: "",
        stock: ""
      });

      setImages([]);
      setModel(null);

      e.target.reset();

    } catch (error) {
      alert(error.message || "Failed to add product.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="add-product-page">

      <div className="add-product-header">
        <h2>Add New Product</h2>
        <p>Enter your product details below.</p>
      </div>

      <form
        className="add-product-form"
        onSubmit={handleSubmit}
      >

        <div className="form-group">
          <label>Product Name *</label>

          <input
            type="text"
            name="name"
            placeholder="Enter product name"
            value={product.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Category *</label>

          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Clothing">Clothing</option>
            <option value="Footwear">Footwear</option>
            <option value="Home & Kitchen">Home & Kitchen</option>
            <option value="Groceries">Groceries</option>
            <option value="Beauty">Beauty</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description *</label>

          <textarea
            name="description"
            placeholder="Enter product description"
            value={product.description}
            onChange={handleChange}
            required
            minLength={5}
            rows="4"
          />
        </div>

        <div className="form-row">

          <div className="form-group">
            <label>Price (₹) *</label>

            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={product.price}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Stock Quantity *</label>

            <input
              type="number"
              name="stock"
              placeholder="Enter stock"
              value={product.stock}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

        </div>

        <div className="form-group">
          <label>Product Images</label>

          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
          />

          <div className="image-preview-container">
            {imagePreviews.map((preview, index) => (
              <div
                className="image-preview"
                key={preview}
              >
                <img src={preview} alt={`Product ${index + 1}`} />

                <button
                  type="button"
                  onClick={() => removeImage(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>3D Product Model (.glb / .gltf)</label>

          <input
            type="file"
            accept=".glb,.gltf"
            onChange={handleModelChange}
          />

          {model && (
            <p>Selected model: {model.name}</p>
          )}
        </div>

        <button
          type="submit"
          className="add-product-btn"
          disabled={loading}
        >
          {loading ? "Adding Product..." : "Add Product"}
        </button>

      </form>
    </div>
  );
}

export default AddProduct;

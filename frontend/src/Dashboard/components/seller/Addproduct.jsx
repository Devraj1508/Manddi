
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

  // Generate image previews
  useEffect(() => {
    const urls = images.map((image) => URL.createObjectURL(image));

    setImagePreviews(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  function handleChange(e) {
    const { name, value } = e.target;

    setProduct({
      ...product,
      [name]: value
    });
  }

  function handleImageChange(e) {
    const selectedImages = Array.from(e.target.files);

    setImages((previousImages) => [
      ...previousImages,
      ...selectedImages.filter(
        (file) => file.type.startsWith("image/")
      )
    ]);

    e.target.value = "";
  }

  function removeImage(index) {
    setImages((previousImages) =>
      previousImages.filter((_, i) => i !== index)
    );
  }

  function handleSubmit(e) {
    e.preventDefault();

    const newProduct = {
      ...product,
      id: Date.now(),
      price: Number(product.price),
      stock: Number(product.stock),
      image: images.length > 0
        ? URL.createObjectURL(images[0])
        : "",
      images,
      model
    };

    addProduct(newProduct);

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
  }

  return (
    <div className="add-product-page">

      <div className="add-product-heading">
        <h1>Add New Product</h1>
        <p>List your products on Dukaan360 marketplace.</p>
      </div>

      <form className="add-product-form" onSubmit={handleSubmit}>

        <h2>Basic Information</h2>

        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={product.category}
            onChange={handleChange}
            required
          >
            <option value="">Select category</option>
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Furniture">Furniture</option>
            <option value="Footwear">Footwear</option>
            <option value="Home Appliances">Home Appliances</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Describe your product..."
            rows="4"
            required
          />
        </div>

        <div className="form-row">

          <div className="form-group">
            <label>Price (₹)</label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              placeholder="Enter price"
              required
            />
          </div>

          <div className="form-group">
            <label>Available Stock</label>
            <input
              type="number"
              name="stock"
              value={product.stock}
              onChange={handleChange}
              min="0"
              placeholder="Enter quantity"
              required
            />
          </div>

        </div>

        <div className="upload-section">

          <h2>Product Images</h2>
          <p className="upload-description">
            Upload clear images of your product from different angles.
          </p>

          <label className="image-upload-box" htmlFor="product-images">
            <span className="upload-icon">＋</span>
            <strong>Click to upload product images</strong>
            <span>PNG, JPG, JPEG or WEBP</span>
            <span className="upload-browse">Browse Images</span>
          </label>

          <input
            id="product-images"
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
            hidden
          />

          {imagePreviews.length > 0 && (
            <div className="image-preview-section">
              <h3>Selected Images ({images.length})</h3>

              <div className="image-preview-grid">
                {imagePreviews.map((preview, index) => (
                  <div className="image-preview-card" key={index}>
                    <img src={preview} alt={`Product ${index + 1}`} />

                    <button
                      type="button"
                      className="remove-image-btn"
                      onClick={() => removeImage(index)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        <div className="upload-section">

          <h2>3D Product Model</h2>
          <p className="upload-description">
            Upload a GLB or GLTF model to let customers inspect your product in 3D.
          </p>

          <label className="model-upload-box" htmlFor="product-model">
            <span className="model-upload-icon">◇</span>
            <strong>
              {model ? model.name : "Choose 3D Model"}
            </strong>
            <span>Supported formats: .glb, .gltf</span>
          </label>

          <input
            id="product-model"
            type="file"
            accept=".glb,.gltf,model/gltf-binary,model/gltf+json"
            onChange={(e) => setModel(e.target.files[0] || null)}
            hidden
          />

          {model && (
            <button
              type="button"
              className="remove-model-btn"
              onClick={() => setModel(null)}
            >
              Remove Model
            </button>
          )}

        </div>

        <button type="submit" className="add-product-btn">
          Add Product
        </button>

      </form>

    </div>
  );
}

export default AddProduct;

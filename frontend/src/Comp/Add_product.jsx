import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Ct from "./Ct";

const Add_product = () => {
  const { token, user } = useContext(Ct);
  const navigate = useNavigate();

  const [productname, setProductname] = useState("");
  const [color, setColor] = useState("");
  const [processor, setProcessor] = useState("");
  const [price, setPrice] = useState("");
  const [featuredImage, setFeaturedImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const allowedEmail = "saikirangundapu2003@gmail.com";
  const isAdmin = user?.email === allowedEmail;

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFeaturedImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setMsg("");

      if (!isAdmin) {
        setMsg("Access denied.");
        return;
      }

      if (!featuredImage) {
        setMsg("Please upload a product image.");
        return;
      }

      setLoading(true);

      const formData = new FormData();
      formData.append("productname", productname);
      formData.append("color", color);
      formData.append("processor", processor);
      formData.append("price", price);
      formData.append("featuredImage", featuredImage);

      await axios.post("https://e-commerce-backend-eikx.onrender.com/addproducts", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setProductname("");
      setColor("");
      setProcessor("");
      setPrice("");
      setFeaturedImage(null);
      setPreview("");
      setMsg("Product added successfully.");

      navigate("/allproducts");
    } catch (error) {
      setMsg(error.response?.data?.message || "Error adding product.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/home");
  };

  if (!isAdmin) {
    return <h3 className="msg">Access denied.</h3>;
  }

  return (
    <div className="add-product-page">
      <div className="add-product-section">
        <h2>Add Product</h2>
        <p>Fill in the details to add a new product to your store.</p>

        {msg && <h3 className="msg">{msg}</h3>}

        <form onSubmit={handleSubmit} className="add-product-form">
          <div className="form-left">
            <div className="input-group">
              <input
                type="text"
                placeholder="Product Name"
                value={productname}
                onChange={(e) => setProductname(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <input
                type="text"
                placeholder="Color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <textarea
                placeholder="Processor"
                value={processor}
                onChange={(e) => setProcessor(e.target.value)}
                required
              />
            </div>

            <div className="input-group">
              <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
                min="0"
              />
            </div>
          </div>

          <div className="form-right">
            <div className="upload-box">
              <label className="upload-label">
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handleImageChange}
                  hidden
                />
                <span>Choose File / Drag & Drop</span>
              </label>

              <p>Allowed Formats: JPG, JPEG, PNG, WEBP</p>
              <p>Maximum File Size: 5 MB</p>

              {preview && (
                <div className="image-preview">
                  <img src={preview} alt="Preview" />
                </div>
              )}
            </div>
          </div>

          <div className="action-buttons">
            <button type="button" onClick={handleCancel} className="cancel-btn">
              Cancel
            </button>
            <button type="submit" className="add-btn" disabled={loading}>
              {loading ? "Adding..." : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Add_product;
